const express = require('express');

const {
  saveNote,
  getNote,
  deleteNote,
} = require('../controllers/noteController');

const verifyToken = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/note', verifyToken, saveNote);

router.get('/note', verifyToken, getNote);

router.delete('/note', verifyToken, deleteNote);

module.exports = router;
