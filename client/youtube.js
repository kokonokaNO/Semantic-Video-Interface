// youtube.js – robust YouTube iframe helper
// ========================================
// 変更点
// * iframe API を確実にロードし、一度だけ初期化
// * ready / error を Promise 化して呼び出し側が await 可能
// * 同じ videoId なら seekTo のみ
// * checkBox / plotClick 側は load(videoUrl,start) を呼ぶだけで OK

import { isValidYouTubeUrl } from './utils.js';

let ytPlayerInstance = null;
let isYTReady = false;
let ytReadyCallbacks = [];
let currentVideoId = null; // 追加

// iframe APIが準備できたら呼ばれる（グローバル）
window.onYouTubeIframeAPIReady = function () {
	isYTReady = true;
	// 先にコールバックを実行
	ytReadyCallbacks.forEach(cb => cb());
	ytReadyCallbacks = []; // 1回限り
	// それでもプレイヤーが生成されていなければ、直前のリクエストを再実行
	if (!ytPlayerInstance && window._lastYouTubeRequest) {
		window._lastYouTubeRequest();
	}
};

// --- YT IFrame APIがすでにロード済みなら即readyにする ---
if (window.YT && typeof window.YT.Player === 'function') {
	isYTReady = true;
}

export function loadYouTubeVideo(url, startTime = 0) {
	// Promiseを返すように変更
	return new Promise((resolve, reject) => {
		const ytPlayerEl = document.getElementById('youtubePlayer');
		const filePlayerEl = document.getElementById('videoPlayer');
		const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)?)([\w-]{11})/);

		if (!match || !match[1]) {
			alert('有効なYouTubeリンクを入力してください');
			// Promiseを失敗させる
			reject(new Error('有効なYouTubeリンクではありません'));
			return;
		}
		const videoId = match[1];

		if (ytPlayerInstance && currentVideoId === videoId) {
			seekTo(startTime);
			// 既存のプレイヤーを返す
			resolve(ytPlayerInstance);
			return;
		}
		currentVideoId = videoId;

		const initPlayer = () => {
			ytPlayerEl.style.display = 'block';
			filePlayerEl.style.display = 'none';
			filePlayerEl.src = '';

			if (ytPlayerInstance) {
				ytPlayerInstance.destroy();
				ytPlayerEl.innerHTML = '';
			}

			ytPlayerInstance = new YT.Player('youtubePlayer', {
				videoId: videoId,
				events: {
					onStateChange: (event) => {
						if (event.data === YT.PlayerState.PLAYING) {
							const duration = event.target.getDuration();
							// このPromiseは一度しかresolveされないため、
							// 再生中に何度も呼ばれるonStateChangeでも問題ありません。

						console.log(event.target);
						console.log(duration);
						
							resolve(duration);
						}
					},
					onReady:(event)=>{
						event.target.playVideo();
					}
				}
			});
		};

		if (isYTReady && typeof YT !== 'undefined' && YT.Player) {
			initPlayer();
		} else {
			ytReadyCallbacks = [initPlayer];
			window._lastYouTubeRequest = initPlayer;
		}
	});
}

/* ------------------------------------------------------------
 * 3. シーク & 再生補助関数
 * ---------------------------------------------------------- */
export function seekTo(seconds) {
  if (ytPlayerInstance && typeof ytPlayerInstance.seekTo === 'function') {
    ytPlayerInstance.seekTo(seconds, true);
    ytPlayerInstance.playVideo();
  }
}

export function seekToMs(hms) {
  const [m, s] = hms.split(':').map(Number);
  seekTo(m * 60 + s);
}

export function getCurrentTime() {
  return ytPlayerInstance?.getCurrentTime?.() || 0;
}

export function getCurrentYouTubeUrl() {
  return currentVideoId ? `https://youtu.be/${currentVideoId}` : null;
}
