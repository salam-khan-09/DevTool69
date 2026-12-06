const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.disable('x-powered-by');

// Render health check
app.get('/healthz', (req, res) => res.status(200).send('ok'));

// Static files (index.html is inside /public)
app.use(express.static(PUBLIC_DIR, { extensions: ['html'], maxAge: '1h' }));

// Anything else -> index.html
app.use((req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`free_web_File running on port ${PORT}`);
});
