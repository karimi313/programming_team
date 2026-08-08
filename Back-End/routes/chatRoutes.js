const express = require('express');
const router = express.Router();
const { getMessages, sendMessage, getRooms, createRoom } = require('../controllers/chatController');
const auth = require('../middleware/auth');

// دریافت پیام‌های یک اتاق
router.get('/messages', auth, getMessages);

// ارسال پیام جدید
router.post('/messages', auth, sendMessage);

// دریافت لیست اتاق‌ها
router.get('/rooms', auth, getRooms);

// ایجاد اتاق جدید
router.post('/rooms', auth, createRoom);

module.exports = router;