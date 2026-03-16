const express = require('express');
const path = require('path');
const diseaseData = require('./data/diseases');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.static('public'));

app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  if (q.length < 2) {
    return res.json([]);
  }

  const results = diseaseData
    .filter(d => d.title.toLowerCase().includes(q) || d.content.toLowerCase().includes(q))
    .slice(0, 20);

  res.json(results);
});

app.get('/api/media', (req, res) => {
  const mediaDir = path.join(__dirname, 'public', 'media');
  const fs = require('fs');
  
  try {
    const files = fs.readdirSync(mediaDir);
    const media = files
      .filter(f => /\.(jpg|jpeg|png|gif|webp|mp4|webm)$/i.test(f))
      .map(f => {
        const ext = path.extname(f).toLowerCase();
        return {
          media: `media/${f}`,
          title: path.basename(f, ext).replace(/[-_]/g, ' '),
          is_video: ['.mp4', '.webm'].includes(ext)
        };
      });
    res.json(media);
  } catch (err) {
    res.json([]);
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
