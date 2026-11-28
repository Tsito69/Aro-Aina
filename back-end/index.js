const express = require('express');
const cors = require('cors');
require('dotenv').config();

const chatRoutes = require('./routes/chatRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Autorise les requêtes depuis d'autres origines (notre app Expo)
app.use(express.json()); // Permet au serveur de comprendre le JSON envoyé par le client

// Routes
app.use('/api/chat', chatRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Le serveur AroAina tourne sur http://localhost:${PORT}`);
});