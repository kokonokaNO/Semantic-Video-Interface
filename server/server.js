const express = require('express');
const cors = require('cors');
const uploadRouter = require('./routes/upload');
const uploadListRouter = require('./routes/uploadsList');
const evaluateRouter = require('./routes/evaluate');
const resultFileRouter = require('./routes/resultFile');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', uploadRouter); // /youtube-segments を含む
app.use('/uploads-list', uploadListRouter);
app.use('/evaluate-segments-with-video', evaluateRouter);
app.use('/result-file', resultFileRouter);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});