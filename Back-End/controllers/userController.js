const User = require('../models/User');

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد',
      });
    }
    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { name, bio, skills, experienceLevel, role, isActive } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد',
      });
    }

    if (req.user.role === 'admin') {
      user.role = role || user.role;
      user.isActive = isActive !== undefined ? isActive : user.isActive;
    }

    user.name = name?.trim() || user.name;
    user.bio = bio?.trim() || user.bio;
    user.skills = Array.isArray(skills) ? skills : user.skills;
    user.experienceLevel = experienceLevel || user.experienceLevel;

    await user.save();

    res.json({
      success: true,
      message: 'کاربر با موفقیت به‌روزرسانی شد',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد',
      });
    }

    await user.deleteOne();
    res.json({
      success: true,
      message: 'کاربر با موفقیت حذف شد',
    });
  } catch (error) {
    next(error);
  }
};
// آپلود آواتار کاربر
exports.uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'هیچ فایلی آپلود نشده است'
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد'
      });
    }

    // ذخیره مسیر فایل در دیتابیس
    const avatarPath = `/uploads/${req.file.filename}`;
    user.avatar = avatarPath;
    await user.save();

    res.json({
      success: true,
      message: 'آواتار با موفقیت آپلود شد',
      data: { avatar: avatarPath }
    });
  } catch (error) {
    next(error);
  }
};