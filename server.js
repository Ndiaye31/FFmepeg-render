const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();
const upload = multer({ dest: '/tmp/' });

app.post('/convert', upload.single('file'), (req, res) => {
  const input = req.file.path;
  const output = `/tmp/out-${Date.now()}.mp4`;
  
  exec(`ffmpeg -i ${input} -vcodec h264 ${output}`, (err) => {
    fs.unlinkSync(input);
    if (err) return res.status(500).send(err.message);
    
    res.download(output, () => fs.unlinkSync(output));
  });
});

app.listen(process.env.PORT || 3000);
