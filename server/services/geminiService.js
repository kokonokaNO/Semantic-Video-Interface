async function evaluateVideoSegments(
  youtubeUrl,
  segments = [],
  scale1,
  scale2,
  concurrency = 3 // デフォルト3（未使用だが互換のため残す）
) {
  const startTime = Date.now(); // API呼び出し前の時刻
  // ...existing code...
  try {
    // ...existing code...
    // Gemini API呼び出し部分（既存のAPI呼び出し処理の直前）
    // ...existing code...
    // 既存のAPI呼び出し処理
    // ...existing code...
    const endTime = Date.now(); // API呼び出し後の時刻
    const elapsed = endTime - startTime;
    console.log(`[Gemini API] 呼び出し所要時間: ${elapsed} ms`);
    // ...existing code...
  } catch (error) {
    // ...existing code...
  }
}