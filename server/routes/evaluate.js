const express = require('express');
const fs = require('fs');
const path = require('path');
const { evaluateVideoSegments, evaluateVideoByFixedLength } =
  require('../services/gemini/evaluateSegments');

const router = express.Router();

/* POST /evaluate-segments
   body: {
     jsonFile: "youtube_172345.json",
     scale1  : { name:"感情", categories:["喜び","悲しみ"] },
     scale2  : { name:"日常性", categories:["日常","非日常"] },
     segmentLengthSeconds: 30   // ← 任意
   }
*/
router.post('/', async (req, res) => {
  try {
    const { jsonFile, scale1, scale2, segmentLengthSeconds } = req.body;
    if (!jsonFile || !scale1 || !scale2)
      return res.status(400).json({ error: '必須フィールド不足' });

    // 履歴ファイルパス配列（例: 必要に応じてリクエストや設定から取得）
    // const historyJsonPaths = ["./server/logs/log-2025-08-24T10-27-57-570Z.json"]; // 例: ['/path/to/history1.json', '/path/to/history2.json']

    // if (historyJsonPaths.length > 0) {
    //   // 履歴ファイルが指定されていれば、その内容を返す
    //   const historyRaw = fs.readFileSync(historyJsonPaths[0], 'utf8');
    //   const historyParsed = JSON.parse(historyRaw);
    //   return res.json(historyParsed);
    // }

    const raw     = fs.readFileSync(
      path.join(__dirname, '../storage/results', jsonFile), 'utf8');
    const parsed  = JSON.parse(raw);
    const url     = parsed.youtubeUrl;
    const segments= parsed.segments || [];
    const duration= parsed.durationSeconds || 600;

    const result = segmentLengthSeconds && segmentLengthSeconds > 0
      ? await evaluateVideoByFixedLength(url, duration, segmentLengthSeconds, scale1, scale2)
      : await evaluateVideoSegments(url, segments, scale1, scale2);

    console.log(`return:${result}`);
    res.json(result);
  } catch (err) {
    console.error('[evaluate-segments]', err);
    res.status(500).json({ error: 'evaluation failed' });
  }
});

module.exports = router;
