const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'عنوان پروژه الزامی است'],
      trim: true,
      maxlength: [100, 'عنوان نباید بیشتر از ۱۰۰ کاراکتر باشد'],
    },
    description: {
      type: String,
      required: [true, 'توضیحات پروژه الزامی است'],
      trim: true,
      maxlength: [2000, 'توضیحات نباید بیشتر از ۲۰۰۰ کاراکتر باشد'],
    },
    technologies: {
      type: [String],
      required: [true, 'حداقل یک تکنولوژی باید انتخاب شود'],
      validate: {
        validator: (v) => v && v.length > 0,
        message: 'حداقل یک تکنولوژی انتخاب کنید',
      },
    },
    githubLink: {
      type: String,
      trim: true,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: 'لینک گیت‌هاب معتبر نیست',
      },
    },
    demoLink: {
      type: String,
      trim: true,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: 'لینک دمو معتبر نیست',
      },
    },
    thumbnail: {
      type: String,
      default: 'default-project.png',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Indexes for performance
projectSchema.index({ title: 'text', description: 'text' });
projectSchema.index({ author: 1, createdAt: -1 });
projectSchema.index({ status: 1, createdAt: -1 });
projectSchema.index({ technologies: 1 });

module.exports = mongoose.model('Project', projectSchema);