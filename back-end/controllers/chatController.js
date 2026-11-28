const aiService = require('../services/aiService');

async function handleChatMessage(req, res) {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({ error: 'Le message est manquant.' });
    }

    const aiReply = await aiService.getAiChatResponse(userMessage);

    res.json({ reply: aiReply });

  } catch (error) {
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
}

module.exports = { handleChatMessage };