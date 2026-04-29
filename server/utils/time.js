function secondsToMS(sec){const m=Math.floor(sec/60);const s=Math.floor(sec%60);return [m,s].map(v=>v.toString().padStart(2,'0')).join(':');}
module.exports={secondsToMS};