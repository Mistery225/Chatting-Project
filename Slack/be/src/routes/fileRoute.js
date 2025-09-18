const router = require("express").Router();
const multer = require('multer');
const upload = multer({dest: 'src/assets/files'})
const {uploadFiles, downloadFile} = require('../controllers/files')

router.post("/upload", upload.array('files'), uploadFiles)
router.post("/download", downloadFile)

module.exports = router