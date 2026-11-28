const API_URL = "http://192.168.209.210:3000";

export const getAiResponse = async (userMessage) => {
  let response; // On déclare la variable response à l'extérieur du try

  try {
    // Fait l'appel réseau au backend
    response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userMessage }),
    });

    // --- GESTION DES ERREURS HTTP ---
    // Si la réponse n'est pas "ok" (ex: erreur 404, 500), on ne continue pas.
    // C'est la partie la plus importante pour corriger ton erreur.
    if (!response.ok) {
      // On essaie de lire le message d'erreur envoyé par le backend s'il y en a un
      const errorData = await response.json().catch(() => null);
      const errorMessage =
        errorData?.error ||
        `Le serveur a répondu avec une erreur ${response.status}.`;
      throw new Error(errorMessage);
    }

    // Si tout va bien, on lit le contenu JSON
    const data = await response.json();

    // On s'assure que le contenu a bien la clé 'reply'
    if (data && typeof data.reply === "string") {
      return data.reply; // Succès ! On retourne la réponse de l'IA.
    } else {
      // Si la réponse est bien en 200 (OK) mais mal formée
      throw new Error(
        "La réponse du serveur est valide mais son contenu est inattendu."
      );
    }
  } catch (error) {
    // --- POINT DE CAPTURE UNIQUE POUR TOUTES LES ERREURS ---
    // Que ce soit une erreur réseau, une erreur HTTP (comme 404), ou une erreur de format JSON,
    // toutes les erreurs finissent ici.

    console.error("Erreur détaillée dans getAiResponse:", error);

    // On retourne TOUJOURS une chaîne de caractères lisible par l'utilisateur.
    // Jamais un objet.
    return "Désolé, une erreur est survenue. Vérifiez que le serveur est bien lancé ou réessayez.";
  }
};
