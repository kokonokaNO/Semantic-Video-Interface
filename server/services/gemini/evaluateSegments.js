const { generateContentJSON } = require('./geminiClient');
const { buildPrompt, buildMultiSegmentPrompt } = require('./promptBuilder');
const { buildResponseSchema, buildMultiResponseSchema } = require('./schemaBuilder');
const { writeLog } = require('../../utils/logger');
const { secondsToMS } = require('../../utils/time');

async function evaluateVideoSegments(youtubeUrl, segments = [], scale1, scale2) {
  if (!youtubeUrl || !Array.isArray(segments) || segments.length === 0) {
    throw new Error('YouTube URLまたはsegmentsが無効です');
  }

  const msSegments = segments.map(seg => ({
    ...seg,
    start: typeof seg.start === 'number' ? secondsToMS(seg.start) : seg.start,
    end: typeof seg.end === 'number' ? secondsToMS(seg.end) : seg.end
  }));

  const prompt = buildMultiSegmentPrompt(msSegments, scale1, scale2);
  const schema = buildMultiResponseSchema(scale1, scale2);

  const result = await generateContentJSON({
    youtubeUrl,
    prompt,
    schema
  });


  // const results = Array.isArray(arr)
  //   ? arr.map((data, i) => ({
  //       segment_index: i,
  //       start: msSegments[i]?.start,
  //       end: msSegments[i]?.end,
  //       ...data
  //     }))
  //   : [];


  writeLog({
    timestamp: new Date().toISOString(),
    youtubeUrl,
    scale1,
    scale2,
    segments: msSegments,
    parsedResults: result
  });

  return { result};
}

async function evaluateVideoByFixedLength(youtubeUrl, durationSeconds, segmentLengthSeconds, scale1, scale2) {
  const segments = [];
  for (let start = 0; start < durationSeconds; start += segmentLengthSeconds) {
    const end = Math.min(start + segmentLengthSeconds, durationSeconds);
    segments.push({ start, end });
  }
  return await evaluateVideoSegments(youtubeUrl, segments, scale1, scale2);
}

module.exports = {
  evaluateVideoSegments,
  evaluateVideoByFixedLength
};