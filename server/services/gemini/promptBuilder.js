function scaleToPromptText(scale) {
  if (!scale || typeof scale !== 'object') return '';
  return `${scale.name}（${(scale.categories || []).join('/')})`;
}

function scaleToCategoryListText(scale) {
  if (!scale || !Array.isArray(scale.categories)) return '';
  return scale.categories.map(c => `「${c}」`).join('、');
}

function buildPrompt(start, end, scale1, scale2) {
  return `
**あなたのタスク:**
提供された単一の短い動画セグメント（音声と映像の両方）を分析してください。

**分析対象セグメント:**
- 開始: ${start}
- 終了: ${end}

**手順:**
1. クリップの内容を最も象徴する発言を一つだけ「」で引用（なければ視覚的事実を記述）
2. クリップ全体を 50〜100 字で要約
3. 上記のみを根拠に次の2つのカテゴリーで分類、必ず下記の選択肢から一つだけ選んでください
   - カテゴリー1: ${scaleToPromptText(scale1)}
     選択肢: ${scaleToCategoryListText(scale1)}
   - カテゴリー2: ${scaleToPromptText(scale2)}
     選択肢: ${scaleToCategoryListText(scale2)}

**出力フォーマット:**
指定されたJSONスキーマに従って出力してください。
`;
}

function buildMultiSegmentPrompt(segments, scale1, scale2) {
  const segList = segments.map((seg, i) => `  ${i + 1}. 開始: ${seg.start}, 終了: ${seg.end}`).join('\n');
  return `
**あなたのタスク:**
提供された複数の短い動画セグメント（音声と映像の両方）をそれぞれ独立に分析してください。

**分析対象セグメント一覧:**
${segList}

**手順:**
1. 各クリップごとに内容を最も象徴する発言を一つだけ「」で引用（なければ視覚的事実を記述）
2. 各クリップ全体を 50〜100 字で要約
3. 上記のみを根拠に次の2つのカテゴリーで分類、必ず下記の選択肢から一つだけ選んでください
   - カテゴリー1: ${scaleToPromptText(scale1)}
     選択肢: ${scaleToCategoryListText(scale1)}
   - カテゴリー2: ${scaleToPromptText(scale2)}
     選択肢: ${scaleToCategoryListText(scale2)}

**出力フォーマット:**
各セグメントごとに、次のJSONスキーマに従ったオブジェクトを配列で返してください。
配列の順番はセグメント一覧の順番と同じにしてください。
指定していないキーは含めないでください。
`;
}

module.exports = { buildPrompt, buildMultiSegmentPrompt, scaleToPromptText, scaleToCategoryListText };