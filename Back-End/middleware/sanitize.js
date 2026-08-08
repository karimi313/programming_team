/**
 * Middleware سفارشی برای پاکسازی ورودی‌ها
 * جایگزین xss-clean و express-mongo-sanitize
 */
const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      // حذف کاراکترهای خطرناک (XSS)
      sanitized[key] = value
        .replace(/[<>]/g, '')           // حذف < و >
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;')
        .trim();
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map(item => 
        typeof item === 'string' ? sanitizeObject({ _: item })._ : item
      );
    } else if (value && typeof value === 'object') {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

// جلوگیری از NoSQL Injection (حذف اپراتورهای $)
const sanitizeMongoQuery = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    // اگر کلید با $ شروع شود، آن را نادیده بگیر (جلوگیری از NoSQL Injection)
    if (key.startsWith('$')) {
      continue;
    }
    if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeMongoQuery(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

module.exports = (req, res, next) => {
  // پاکسازی body
  if (req.body) {
    req.body = sanitizeObject(req.body);
    req.body = sanitizeMongoQuery(req.body);
  }
  
  // پاکسازی query (بدون تغییر مستقیم، بلکه کپی و جایگزینی)
  if (req.query && Object.keys(req.query).length > 0) {
    const cleanedQuery = sanitizeObject(req.query);
    const safeQuery = sanitizeMongoQuery(cleanedQuery);
    // بازنویسی req.query با استفاده از Object.assign
    Object.assign(req.query, safeQuery);
  }
  
  // پاکسازی params
  if (req.params) {
    req.params = sanitizeObject(req.params);
  }
  
  next();
};