const express = require("express");
const cors = require("cors")
const db = require("./db.js")

const app = express();
app.use(cors({
    origin: "*",
    allowedHeaders: "*",
    methods: "*"
}))
app.use(express.static("static"))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", async (req, res)=>{
    try{
        let [result, _] = await db.query("SHOW TABLES")
        res.status(200).json(result)
    }catch(error){
        res.status(500).send(error.message)
        console.log(error)
    }
})

app.listen(3000, () => console.log("Server started on port 3000"));

const express = require('express');
const upload = require('./multer.config');

const app = express();

app.post('/upload', upload.single('audio'), (req, res) => {
  res.json({
    message: 'Файл завантажено',
    file: req.file
  });
});

app.listen(3000);

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/images/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Дозволені лише зображення'));
  }
};

module.exports = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
