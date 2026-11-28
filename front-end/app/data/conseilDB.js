const conseilDB = [
  "Bois au moins 1,5 L d'eau par jour.",
  "Fais 30 minutes d'activité physique chaque jour.",
  "Mange des fruits et légumes à chaque repas.",
  "Dors au moins 7 à 8 heures par nuit.",
  "Évite les aliments ultra-transformés.",
  "Fais des pauses régulières en cas de travail prolongé sur écran.",
  "Respire profondément 5 minutes chaque jour.",
  "Réduis ta consommation de sucre et de sel.",
  "Expose-toi à la lumière naturelle le matin.",
  "Pratique la méditation ou le yoga.",
  "Évite les écrans 30 minutes avant de dormir.",
  "Ne saute pas le petit déjeuner.",
  "Garde une posture droite pour éviter les douleurs dorsales.",
  "Lave-toi les mains régulièrement.",
  "Écoute ton corps et repose-toi si nécessaire.",
  "Consomme des protéines à chaque repas.",
  "Prévois des moments pour te détendre chaque jour.",
  "Grignote intelligemment : fruits, noix, graines.",
  "Planifie tes repas à l'avance.",
  "Sois régulier dans tes heures de coucher et de lever.",
  "Limite ta consommation de boissons sucrées.",
  "Prends le temps de bien mâcher tes aliments.",
  "Passe du temps en nature aussi souvent que possible.",
  "Évite les repas trop lourds le soir.",
  "Fais attention à ta respiration en cas de stress.",
  "Établis une routine du soir pour bien dormir.",
  "Favorise les aliments riches en fibres.",
  "Marche autant que possible dans ta journée.",
  "Réduis ta consommation d'alcool.",
  "Prends soin de ta santé mentale autant que de ton corps.",
];

let today = Math.floor(Math.random() * conseilDB.length);

function nextConseil() {
  return conseilDB[Math.floor(Math.random() * conseilDB.length)];
}
function getConseilToday() {
  return conseilDB[today];
}

export { nextConseil, getConseilToday };
