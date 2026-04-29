// utils.js
// 共通ユーティリティ関数

// parseCategoriesは旧形式用。今後は未使用。
export function parseCategories(categoryInput) {
	if (!categoryInput || typeof categoryInput !== 'object') return { name: '', values: [] };
	if (categoryInput.name && Array.isArray(categoryInput.categories)) {
		return { name: categoryInput.name, values: categoryInput.categories };
	}
	return { name: '', values: [] };
}

export function isValidYouTubeUrl(url) {
	return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/.test(url);
}

export function formatTime(seconds) {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function msToSeconds(timeStr) {
  if (typeof timeStr !== 'string') return 0;

  // 例: ["1","23"] or ["0","02","17"]
  const parts = timeStr.split(':').map(p => parseInt(p, 10));

  if (parts.some(isNaN)) return 0;

  // hh:mm:ss
  if (parts.length === 3) {
    const [h, m, s] = parts;
    return h * 3600 + m * 60 + s;
  }

  // mm:ss
  if (parts.length === 2) {
    const [m, s] = parts;
    return m * 60 + s;
  }

  // すでに秒数が渡ってくるなどその他
  return Number(timeStr) || 0;
}

