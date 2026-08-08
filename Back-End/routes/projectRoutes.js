const express = require('express');
const router = express.Router();
const { createProject, getProjects, getProjectById, updateProject, deleteProject, uploadProjectThumbnail} = require('../controllers/projectController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload')

router.post('/', auth, createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);
router.put('/:id', auth, updateProject);
router.delete('/:id', auth, deleteProject);
router.post('/:id/upload-thumbnail', auth, upload.single('thumbnail'), uploadProjectThumbnail);

module.exports = router;