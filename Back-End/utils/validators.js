/**
* اعتبارسنجی ایمیل
*/
exports.validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
* اعتبارسنجی رمز عبور (حداقل ۶ کاراکتر)
*/
exports.validatePassword = (password) => {
  return password && password.length >= 6;
};

/**
* اعتبارسنجی URL
*/
exports.validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
* پاکسازی ورودی (جلوگیری از XSS)
*/
exports.sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.replace(/[<>]/g, '').trim();
};

/**
* اعتبارسنجی مهارت‌ها
*/
exports.validateSkills = (skills) => {
  if (!Array.isArray(skills)) return false;
  const validSkills = ['React', 'Laravel', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'Vue.js', 'Angular', 'Django', 'Flutter'];
  return skills.every(skill => validSkills.includes(skill));
};

/**
* اعتبارسنجی سطح تجربه
*/
exports.validateExperienceLevel = (level) => {
  const validLevels = ['Junior', 'Mid-Level', 'Senior', 'Lead'];
  return validLevels.includes(level);
};

/**
* اعتبارسنجی شناسه MongoDB
*/
exports.validateObjectId = (id) => {
  const ObjectId = require('mongoose').Types.ObjectId;
  return ObjectId.isValid(id);
};