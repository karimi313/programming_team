const multer = require('multer');
const path = require('path');
const fs = require('fs');

// اطمینان از وجود پوشه uploads
const uploadDir = path.join(__dirname, '../config');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// تنظیمات ذخیره‌سازی
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // ایجاد نام یکتا: timestamp + random + extension
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + path.extname(file.originalname));
  }
});

// فیلتر نوع فایل (فقط تصاویر)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  }
  cb(new Error('فقط تصاویر با فرمت jpeg, jpg, png, gif, webp مجاز هستند'), false);
};

// تنظیمات نهایی
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 1 // حداکثر ۱ فایل
  }
});

module.exports = upload;