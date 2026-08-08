const express = require('express');
const router = express.Router();
const { getStats, manageUser, getPendingProjects, approveProject, rejectProject } = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// آمار کلی
router.get('/stats', auth, admin, getStats);

// مدیریت کاربران
router.put('/users/:id', auth, admin, manageUser);

// پروژه‌های در انتظار
router.get('/projects/pending', auth, admin, getPendingProjects);

// تایید پروژه
router.put('/projects/:id/approve', auth, admin, approveProject);

// رد پروژه
router.put('/projects/:id/reject', auth, admin, rejectProject);

module.exports = router;