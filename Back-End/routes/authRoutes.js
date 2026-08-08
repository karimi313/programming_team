const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('نام الزامی است').isLength({ min: 2 }).withMessage('نام حداقل ۲ کاراکتر باشد'),
    body('email').isEmail().withMessage('ایمیل معتبر نیست'),
    body('password').isLength({ min: 6 }).withMessage('رمز عبور حداقل ۶ کاراکتر باشد'),
  ],
  register
);

router.post('/login', login);

router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

module.exports = router;