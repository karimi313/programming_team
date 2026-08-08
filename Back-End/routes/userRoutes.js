const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser, deleteUser, uploadAvatar } = require('../controllers/userController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload')

router.get('/', auth, admin, getUsers);
router.get('/:id', auth, getUserById);
router.put('/:id', auth, updateUser);
router.delete('/:id', auth, admin, deleteUser);
router.post('/upload-avatar', auth, upload.single('avatar'), uploadAvatar);

module.exports = router;