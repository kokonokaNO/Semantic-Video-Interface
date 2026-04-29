const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

/** GET /uploads-list
 *  storage/results フォルダにある *.json のファイル名一覧を返す
 */
router.get('/', (req, res) => {
  try {
    const dir = path.join(__dirname, '../storage/results');
    if (!fs.existsSync(dir)) return res.json([]);   // 初回は空配列

    const files = fs
      .readdirSync(dir)
      .filter(f => f.endsWith('.json'));            // ← 必要なら絞り込み

    res.json(files);
  } catch (err) {
    console.error('[uploads-list] error:', err);
    res.status(500).json({ error: 'failed to load list' });
  }
});

module.exports = router;
