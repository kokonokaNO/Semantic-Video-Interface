// routes/resultFile.js
// ---------------------
// 取得済み JSON ファイル（storage/results 配下）を返す API
//   GET /result-file/:name
//   例: /result-file/youtube_1752.json

const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

router.get('/:name', (req, res) => {
  const file = req.params.name;
  if (!file.endsWith('.json')) {
    return res.status(400).json({ error: 'bad file request' });
  }
  const fullPath = path.join(__dirname, '../storage/results', file);
  if (!fs.existsSync(fullPath)) {
    return res.status(404).json({ error: 'file not found' });
  }
  res.sendFile(fullPath, err => {
    if (err) {
      console.error('[result-file] sendFile error', err);
      res.status(500).json({ error: 'cannot send file' });
    }
  });
});

module.exports = router;

// -------------------------------------------------------------
// server.js への追加パッチ
// -------------------------------------------------------------
// const resultFileRouter = require('./routes/resultFile');
// app.use('/', resultFileRouter);
// ※ evaluateRouter / uploadRouter と同じレベルで use してください
