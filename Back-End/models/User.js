const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'نام کاربری الزامی است'],
      trim: true,
      minlength: [2, 'نام باید حداقل ۲ کاراکتر باشد'],
      maxlength: [50, 'نام نباید بیشتر از ۵۰ کاراکتر باشد'],
    },
    email: {
      type: String,
      required: [true, 'ایمیل الزامی است'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'ایمیل معتبر نیست'],
    },
    password: {
      type: String,
      required: [true, 'رمز عبور الزامی است'],
      minlength: [6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'],
      select: false,
    },
    avatar: {
      type: String,
      default: 'default-avatar.png',
    },
    bio: {
      type: String,
      default: '',
      maxlength: [500, 'بیوگرافی نباید بیشتر از ۵۰۰ کاراکتر باشد'],
    },
    skills: {
      type: [String],
      enum: ['React', 'Laravel', 'Node.js', 'Express', 'MongoDB', 'JavaScript',
        'TypeScript', 'Python', 'PHP', 'Vue.js', 'Angular', 'Django', 'Flutter', 'CSS'],
      default: [],
    },
    experienceLevel: {
      type: String,
      enum: ['Junior', 'Mid-Level', 'Senior', 'Lead'],
      default: 'Junior',
    },
    role: {
      type: String,
      enum: ['user', 'admin', 'moderator'],
      default: 'user',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    projectsCount: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  { timestamps: true }
);

// Hash password before saving
// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();
//   try {
//     const salt = await bcrypt.genSalt(12);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (error) {
//     next(error);
//   }
// });

// // Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Remove sensitive fields when converting to JSON
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', userSchema);