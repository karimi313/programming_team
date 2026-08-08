const User = require('../models/User');
const Project = require('../models/Project');

/**
* دریافت آمار کلی
*/
exports.getStats = async (req, res, next) => {
  try {
    const [totalUsers, activeUsers, totalProjects, pendingProjects, approvedProjects] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      Project.countDocuments(),
      Project.countDocuments({ status: 'pending' }),
      Project.countDocuments({ status: 'approved' }),
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        activeUsers,
        totalProjects,
        pendingProjects,
        approvedProjects,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
* مدیریت کاربر (فعال/غیرفعال/حذف)
*/
exports.manageUser = async (req, res, next) => {
  try {
    const { action } = req.body; // 'activate', 'deactivate', 'delete'
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد',
      });
    }

    if (user.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'امکان تغییر وضعیت ادمین وجود ندارد',
      });
    }

    let message = '';
    switch (action) {
      case 'activate':
        user.isActive = true;
        message = 'کاربر فعال شد';
        break;
      case 'deactivate':
        user.isActive = false;
        message = 'کاربر غیرفعال شد';
        break;
      case 'delete':
        await user.deleteOne();
        return res.json({
          success: true,
          message: 'کاربر با موفقیت حذف شد',
        });
      default:
        return res.status(400).json({
          success: false,
          message: 'عملیات نامعتبر است',
        });
    }

    await user.save();
    res.json({
      success: true,
      message,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
* دریافت پروژه‌های در انتظار
*/
exports.getPendingProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ status: 'pending' })
      .populate('author', 'name email avatar')
      .populate('members', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
* تایید پروژه
*/
exports.approveProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد',
      });
    }

    project.status = 'approved';
    await project.save();

    res.json({
      success: true,
      message: 'پروژه تایید شد',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
* رد پروژه
*/
exports.rejectProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد',
      });
    }

    project.status = 'rejected';
    await project.save();

    res.json({
      success: true,
      message: 'پروژه رد شد',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};