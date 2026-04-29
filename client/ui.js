// ui.js
// UI表示・状態管理
import { formatTime } from './utils.js';

export function showUploadStatus(message) {
	const status = document.getElementById('uploadStatus');
	status.textContent = message;
	status.style.display = 'block';
}
export function hideUploadStatus() {
	document.getElementById('uploadStatus').style.display = 'none';
}

export function displaySegments(segments) {
	const segmentContainer = document.getElementById('segmentDetails');
	segmentContainer.style.display = 'block';
	let segmentList = '<h3>セグメント一覧</h3><div class="segment-list">';
	segments.forEach((segment, index) => {
		const startTime = segment.start; // hh:mm:ss形式
		const endTime = segment.end;     // hh:mm:ss形式
		segmentList += `
			<div class="segment-item" onclick="playSegment('${startTime}', '${endTime}', ${index})">
				<div class="segment-time">${startTime} - ${endTime}</div>
				<div class="segment-text">${segment.text}</div>
				<div class="segment-topic">${segment.topic}</div>
			</div>
		`;
	});
	segmentList += '</div>';
	document.getElementById('detailsText').innerHTML = segmentList;
}
