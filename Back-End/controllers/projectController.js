const Project = require('../models/Project');
const User = require('../models/User');

exports.createProject = async (req, res, next) => {
  try {
    const { title, description, technologies, githubLink, demoLink } = req.body;

    if (!title || !description || !technologies || !technologies.length) {
      return res.status(400).json({
        success: false,
        message: 'عنوان، توضیحات و حداقل یک تکنولوژی الزامی است',
      });
    }

    const project = await Project.create({
      title: title.trim(),
      description: description.trim(),
      technologies,
      githubLink: githubLink?.trim() || undefined,
      demoLink: demoLink?.trim() || undefined,
      author: req.user.id,
      members: [req.user.id],
    });

    await User.findByIdAndUpdate(req.user.id, { $inc: { projectsCount: 1 } });

    res.status(201).json({
      success: true,
      message: 'پروژه با موفقیت ایجاد شد',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

exports.getProjects = async (req, res, next) => {
  try {
    const { search, technology, status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (technology) filter.technologies = technology;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .populate('author', 'name email avatar')
        .populate('members', 'name email avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Project.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: projects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('author', 'name email avatar skills')
      .populate('members', 'name email avatar skills');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد',
      });
    }

    project.views += 1;
    await project.save();

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد',
      });
    }

    if (project.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'شما دسترسی به‌روزرسانی این پروژه را ندارید',
      });
    }

    const allowed = ['title', 'description', 'technologies', 'githubLink', 'demoLink', 'status'];
    const updates = {};
    Object.keys(req.body).forEach((key) => {
      if (allowed.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const updated = await Project.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'پروژه با موفقیت به‌روزرسانی شد',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد',
      });
    }

    if (project.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'شما دسترسی حذف این پروژه را ندارید',
      });
    }

    await project.deleteOne();
    await User.findByIdAndUpdate(project.author, { $inc: { projectsCount: -1 } });

    res.json({
      success: true,
      message: 'پروژه با موفقیت حذف شد',
    });
  } catch (error) {
    next(error);
  }
};
// آپلود تصویر شاخص پروژه
exports.uploadProjectThumbnail = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'هیچ فایلی آپلود نشده است'
      });
    }

    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'پروژه یافت نشد'
      });
    }

    // بررسی دسترسی (فقط نویسنده یا ادمین)
    if (project.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'شما دسترسی آپلود برای این پروژه را ندارید'
      });
    }

    // ذخیره مسیر فایل
    const thumbnailPath = `/uploads/${req.file.filename}`;
    project.thumbnail = thumbnailPath;
    await project.save();

    res.json({
      success: true,
      message: 'تصویر پروژه با موفقیت آپلود شد',
      data: { thumbnail: thumbnailPath }
    });
  } catch (error) {
    next(error);
  }
};