const mongoose = require('mongoose');

const chatRoomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'نام اتاق الزامی است'],
      trim: true,
      maxlength: [50, 'نام اتاق نباید بیشتر از ۵۰ کاراکتر باشد'],
    },
    type: {
      type: String,
      enum: ['public', 'private', 'group'],
      default: 'public',
    },
    members: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChatRoom', chatRoomSchema);