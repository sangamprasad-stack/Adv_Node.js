const path = require('path');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const base = path.parse(file.originalname).name.replace(/\s+/g, '_').toLowerCase();
    const stamp = new Date().toISOString().slice(0,19).replace(/[:T]/g,'');
    cb(null, `${base}_${stamp}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    const ok = ['.pdf', '.mp4', '.avi', '.mov'].includes(path.extname(file.originalname).toLowerCase());
    cb(ok ? null : new Error('Unsupported file type'), ok);
  }
});

module.exports = { upload };