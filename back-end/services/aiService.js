const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config(); // Charge les variables du fichier .env

// Configure l'API avec la clé
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// La fonction principale qui interroge Gemini
async function getAiChatResponse(userMessage) {
  // Le "briefing" de l'IA pour contraindre son comportement
  const systemPrompt = `
    Tu es "AroAina", un assistant de bien-être bienveillant et concis.
    Ton rôle est UNIQUEMENT de répondre aux questions liées à la santé, au bien-être, à la santé mentale, à la gestion du stress et aux conseils de vie saine.
    Si la question de l'utilisateur ne concerne pas ces domaines (par exemple: programmation, histoire, célébrités), tu DOIS répondre poliment avec la phrase exacte : "Je suis programmé pour répondre uniquement aux questions concernant la santé et le bien-être. Comment puis-je t'aider dans ce domaine ?"
    Tes réponses doivent être courtes, faciles à comprendre et résumées en un seul paragraphe.
    Pour les simples salutations (comme "bonjour", "salut", "ça va ?"), réponds de manière brève et amicale.
  `;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest",
    });

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: systemPrompt }] },
        {
          role: "model",
          parts: [
            {
              text: "Compris. Je suis Aro, prêt à aider sur les sujets de santé et bien-être.",
            },
          ],
        },
      ],
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error("Erreur avec l'API Gemini :", error);
    return "une erreur c'est produit, veuillez reessayer plus tard.";
  }
}

module.exports = { getAiChatResponse };
