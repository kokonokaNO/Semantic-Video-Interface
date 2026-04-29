// api.js
// サーバー通信関連

export const serverURL = 'http://localhost:3000';

export async function fetchList() {
	const response = await fetch(`${serverURL}/uploads-list`);
	if (!response.ok) throw new Error('ファイル一覧の取得に失敗しました');
	return await response.json();
}

export async function fetchJsonFile(jsonPath) {
	const response = await fetch(jsonPath);
	if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
	return await response.json();
}

export async function postEvaluateSegments(body) {
	console.log("postEvaluateSegments");
	const response = await fetch(`${serverURL}/evaluate-segments-with-video`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	console.log(response);

	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.error || '評価に失敗しました');
	}
	return await response.json();
}

export async function dummyEvaluateSegments(body) {
	console.log(`sending dummy request:${body}`);
	const response = await fetch(`${serverURL}/dummy-segments-with-video`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.error || '評価に失敗しました');
	}
	return await response.json();
}
