const express = require('express');
const app = express();
const port = 3001;
const data = require('./wintechData.json');

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

app.get('/api/images', (req, res) => {
  res.json(data.images);
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});