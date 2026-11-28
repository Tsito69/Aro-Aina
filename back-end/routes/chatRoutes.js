const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Définit la route POST pour /api/chat
router.post('/', chatController.handleChatMessage);

module.exports = router;