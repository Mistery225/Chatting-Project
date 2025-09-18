const File = require('../models/File')

exports.uploadFiles = async (req, res) => {
    try {
        let fileList = req.files;
        if (!fileList.length) res.json('err');
        let { sender, receivers } = req.body;

        let files = fileList.map((file) => {
            return { originalname: file.originalname, filename: file.filename }
        });
        let file = new File({ sender, receivers, files });
        await file.save();
        res.json('');
    } catch (error) {
        res.status(500).json({ data: error, message: "Error", status: "error" })
    }
}
exports.downloadFile = (req, res) => {
    try {
        let file = req.body;

        console.load('downloadFile => ', file)
    } catch (error) {
        res.status(500).json({ data: error, message: "Error", status: "error" })
    }
}