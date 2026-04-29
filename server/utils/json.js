// utils/json.js (robust JSON parser)

function safeParseJsonResponse(txt) {
  if (!txt || typeof txt !== 'string') throw new Error('empty response');

  // 1) コードフェンス ```json ... ``` を取り除く
  let cleaned = txt.replace(/```[\s\S]*?json[\s\S]*?```/i, m => m.replace(/```[\s\S]*?json\s*|```/gi, ''));
  cleaned = cleaned.replace(/```/g, '');

  // 2) 先頭と末尾の不要文字を除去
  cleaned = cleaned.trim();

  // 3) 最初と最後の波括弧で囲まれた部分を抽出
  const first = cleaned.indexOf('{');
  const last  = cleaned.lastIndexOf('}');
  if (first === -1 || last === -1 || last < first)
    throw new SyntaxError('JSON braces not found');
  let jsonStr = cleaned.substring(first, last + 1);

  // 4) 末尾カンマを除去 ( ,} / ,] )
  jsonStr = jsonStr.replace(/,\s*([}\]])/g, '$1');


  // 5) パース
  return JSON.parse(JSON.stringify(jsonStr));
}

module.exports = { safeParseJsonResponse };
