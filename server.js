// ============================================================
// AAKANSHA MAURYA — PORTFOLIO BACKEND SERVER
// ============================================================
// Run: node server.js  (or: npm run dev  for auto-reload)
// Runs on: http://localhost:3000
// ============================================================

const express = require('express');
const cors = require('cors');
const Parser = require('rss-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------------------------------------------------------------
// MIDDLEWARE
// ---------------------------------------------------------------
app.use(cors());
app.use(express.json());

// Serve everything inside /public as static files
// (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// ---------------------------------------------------------------
// API: GET /api/articles
// Fetches articles from Medium RSS feed and returns them as JSON.
// Your Medium username is already set — just publish on Medium
// and they'll appear here automatically!
// ---------------------------------------------------------------
app.get('/api/articles', async (req, res) => {
  try {
    const parser = new Parser({
      headers: { 'User-Agent': 'PortfolioBot/1.0' },
      timeout: 10000
    });

    // ✏️ CHANGE THIS if your Medium username ever changes
    const MEDIUM_USERNAME = '@aakansha.maurya57';
    const feed = await parser.parseURL(`https://medium.com/feed/${MEDIUM_USERNAME}`);

    const articles = feed.items.map(item => ({
      title: item.title || 'Untitled',
      link: item.link || '#',
      date: item.pubDate || item.isoDate || '',
      categories: item.categories || [],
      snippet: item.contentSnippet
        ? item.contentSnippet.substring(0, 200).trim() + '...'
        : '',
      thumbnail: extractThumbnail(item['content:encoded'] || '')
    }));

    res.json({ success: true, articles });

  } catch (error) {
    console.error('Medium RSS fetch error:', error.message);
    // Return empty list if RSS fails (graceful fallback)
    res.json({ success: false, articles: [], error: error.message });
  }
});

// Helper to pull the first image out of an RSS item's HTML content
function extractThumbnail(html) {
  const match = html.match(/<img[^>]+src="([^"]+)"/);
  return match ? match[1] : null;
}

// ---------------------------------------------------------------
// API: GET /api/projects
// Returns the projects list from data/projects.json
// To add a project: edit data/projects.json directly in VS Code
// ---------------------------------------------------------------
app.get('/api/projects', (req, res) => {
  try {
    const data = fs.readFileSync(path.join(__dirname, 'data', 'projects.json'), 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Could not load projects', details: err.message });
  }
});

// ---------------------------------------------------------------
// API: GET /api/casestudies
// Returns the case studies list from data/casestudies.json
// To add a case study: edit data/casestudies.json in VS Code
// ---------------------------------------------------------------
app.get('/api/casestudies', (req, res) => {
  try {
    const data = fs.readFileSync(path.join(__dirname, 'data', 'casestudies.json'), 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Could not load case studies', details: err.message });
  }
});

// ---------------------------------------------------------------
// SPA FALLBACK — serves index.html for any unmatched route
// (handles /about, /blog, etc. going directly in the browser)
// ---------------------------------------------------------------
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------------------------------------------------------------
// START SERVER
// ---------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio running at: http://localhost:${PORT}`);
  console.log(`   Press Ctrl+C to stop.\n`);
});
