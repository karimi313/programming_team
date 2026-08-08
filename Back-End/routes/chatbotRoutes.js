// backend/routes/chatbotRoutes.js
const express = require('express');
const router = express.Router();
const { getChatbotResponse } = require('../utils/chatbot');

router.post('/', (req, res) => {
  try {
    const { message, lang = 'fa' } = req.body;
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'پیام الزامی است',
      });
    }
    const response = getChatbotResponse(message, lang);
    res.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      message: 'خطا در پردازش درخواست',
    });
  }
});

module.exports = router;