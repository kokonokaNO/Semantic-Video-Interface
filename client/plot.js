// plot.js
// プロット描画関連
import { parseCategories } from './utils.js';

export const plotColors = [
	'#f1c40f', '#ff6b6b', '#4ecdc4', '#ffd93d', '#9b59b6',
	'#e67e22', '#2ecc71', '#e74c3c', '#3498db', '#50bfff'
];

function scaleToPromptText(scale) {
	if (!scale || typeof scale !== 'object') return '';
	return scale.name ? `${scale.name}（${Array.isArray(scale.categories) ? scale.categories.join('/') : ''}）` : '';
}

function scaleToCategoryListText(scale) {
	if (!scale || !Array.isArray(scale.categories)) return '';
	return scale.categories.map(c => `「${c}」`).join('、');
}

export function addPlotAxes(scale1, scale2) {
	const plotArea = document.getElementById('plotArea');
	plotArea.innerHTML = '';

	// plot-area-innerを用意
	let plotAreaInner = document.getElementById('plotAreaInner');
	if (!plotAreaInner) {
		plotAreaInner = document.createElement('div');
		plotAreaInner.id = 'plotAreaInner';
		plotAreaInner.className = 'plot-area-inner';
		plotArea.appendChild(plotAreaInner);
	}
	plotAreaInner.innerHTML = '';

	const cat1 = scale1 && scale1.name ? { name: scale1.name, values: scale1.categories } : { name: '', values: [] };
	const cat2 = scale2 && scale2.name ? { name: scale2.name, values: scale2.categories } : { name: '', values: [] };

	const nCols = cat1.values.length;
	const nRows = cat2.values.length;

	// --- 升目グリッド描画 ---
	for (let i = 0; i < nCols; i++) {
		for (let j = 0; j < nRows; j++) {
			const cell = document.createElement('div');
			cell.className = 'plot-grid-cell';
			cell.style.position = 'absolute';
			cell.style.left = `${(i / nCols) * 100}%`;
			cell.style.top = `${(j / nRows) * 100}%`;
			cell.style.width = `${100 / nCols}%`;
			cell.style.height = `${100 / nRows}%`;
			cell.style.border = '1px solid #444';
			cell.style.boxSizing = 'border-box';
			cell.style.pointerEvents = 'none';
			cell.style.background = 'transparent';
			plotAreaInner.appendChild(cell);
		}
	}

	// --- X軸カテゴリ名 ---
	for (let i = 0; i < nCols; i++) {
		const label = document.createElement('div');
		label.className = 'plot-x-label';
		label.textContent = cat1.values[i];
		label.style.position = 'absolute';
		label.style.left = `${((i + 0.5) / nCols) * 100}%`;
		label.style.bottom = '-32px';
		label.style.transform = 'translateX(-50%)';
		label.style.zIndex = '3';
		plotAreaInner.appendChild(label);
	}

	// --- Y軸カテゴリ名 ---
	for (let j = 0; j < nRows; j++) {
		const label = document.createElement('div');
		label.className = 'plot-y-label';
		label.textContent = cat2.values[j];
		label.style.position = 'absolute';
		label.style.top = `${((j + 0.5) / nRows) * 100}%`;
		label.style.left = '-8px';
		label.style.transform = 'translate(-100%, -50%)';
		label.style.zIndex = '3';
		plotAreaInner.appendChild(label);
	}

	addAxisNames(scale1.name, scale2.name);
}

function addAxisNames(xName = 'X軸', yName = 'Y軸') {
  const plot = document.getElementById('plotAreaInner');

  // 既存の軸名を削除（重複防止）
  plot.querySelectorAll('.plot-axis').forEach(el => el.remove());

  // X軸名
  const xAxis = document.createElement('div');
  xAxis.className = 'plot-axis x';
  xAxis.textContent = xName;
  plot.appendChild(xAxis);

  // Y軸名
  const yAxis = document.createElement('div');
  yAxis.className = 'plot-axis y';
  yAxis.textContent = yName;
  plot.appendChild(yAxis);
}


// plotSegments, updatePlotLegend などもこのファイルに分割可能
