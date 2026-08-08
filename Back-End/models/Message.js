const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    room: {
      type: String,
      required: [true, 'اتاق پیام الزامی است'],
      trim: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'محتوا الزامی است'],
      trim: true,
      maxlength: [5000, 'محتوا نباید بیشتر از ۵۰۰۰ کاراکتر باشد'],
    },
    type: {
      type: String,
      enum: ['text', 'code', 'file'],
      default: 'text',
    },
    fileUrl: {
      type: String,
      trim: true,
    },
    readBy: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
    isEdited: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

messageSchema.index({ room: 1, createdAt: -1 });
messageSchema.index({ sender: 1, createdAt: -1 });

module.exports = mongoose.model('Message', messageSchema);