module.exports = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'احراز هویت نشده‌اید',
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'دسترسی محدود به ادمین',
    });
  }

  next();
};