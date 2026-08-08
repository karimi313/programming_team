const Message = require('../models/Message');
const ChatRoom = require('../models/ChatRoom');

/**
* دریافت پیام‌های یک اتاق
*/
exports.getMessages = async (req, res, next) => {
  try {
    const { room, limit = 50, before } = req.query;

    if (!room) {
      return res.status(400).json({
        success: false,
        message: 'شناسه اتاق الزامی است',
      });
    }

    const filter = { room };
    if (before) {
      filter.createdAt = { $lt: new Date(before) };
    }

    const messages = await Message.find(filter)
      .populate('sender', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: messages.reverse(),
    });
  } catch (error) {
    next(error);
  }
};

/**
* ارسال پیام جدید
*/
exports.sendMessage = async (req, res, next) => {
  try {
    const { room, content, type = 'text', fileUrl } = req.body;

    if (!room || !content) {
      return res.status(400).json({
        success: false,
        message: 'اتاق و محتوا الزامی است',
      });
    }

    const message = await Message.create({
      room,
      sender: req.user.id,
      content: content.trim(),
      type,
      fileUrl: fileUrl || undefined,
      readBy: [req.user.id],
    });

    const populated = await Message.findById(message._id)
      .populate('sender', 'name email avatar');

    res.status(201).json({
      success: true,
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

/**
* دریافت لیست اتاق‌های کاربر
*/
exports.getRooms = async (req, res, next) => {
  try {
    const rooms = await ChatRoom.find({
      members: req.user.id,
      isActive: true,
    }).populate('members', 'name email avatar');

    res.json({
      success: true,
      data: rooms,
    });
  } catch (error) {
    next(error);
  }
};

/**
* ایجاد اتاق جدید
*/
exports.createRoom = async (req, res, next) => {
  try {
    const { name, type = 'public', members = [] } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'نام اتاق الزامی است',
      });
    }

    const room = await ChatRoom.create({
      name: name.trim(),
      type,
      members: [req.user.id, ...members],
      admin: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: room,
    });
  } catch (error) {
    next(error);
  }
};
