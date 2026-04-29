const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

/**
 * POST /youtube-segments
 * @body { youtubeUrl: string, durationSeconds: number }
 * → YouTube URLとdurationだけを保存
 */
router.post('/youtube-segments', async (req, res) => {
    
  try {
    const { youtubeUrl, durationSeconds } = req.body;


    if (!youtubeUrl || typeof youtubeUrl !== 'string') {
      return res.status(400).json({ error: '無効な YouTube URL' });
    }
    if (!durationSeconds || typeof durationSeconds !== 'number') {
      return res.status(400).json({ error: 'durationSeconds が不正です' });
    }


    const id = Date.now();
    const filename = `youtube_${id}.json`;

    const jsonData = {
      youtubeUrl,
      durationSeconds
    };



    const filePath = path.join(__dirname, '../storage/results', filename);
    fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2), 'utf8');

    res.json({ message: '保存完了', jsonFile: filename });
  } catch (err) {
    console.error('[youtube-segments] error:', err);
    res.status(500).json({ error: '保存に失敗しました' });
  }
});

module.exports = router;