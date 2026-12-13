const ADRESSE_DESTINATAIRE = "bebouse.programmation@gmail.com";

function doPost(e) {
  const parametres = e && e.parameter ? e.parameter : {};

  if (parametres.website) {
    return ContentService.createTextOutput("ok");
  }

  const message = String(parametres.message || "").trim();
  if (!message || message.length > 2000) {
    throw new Error("La demande est vide ou dépasse 2000 caractères.");
  }

  MailApp.sendEmail({
    to: ADRESSE_DESTINATAIRE,
    subject: "Question pour AI humaine",
    body: message
  });

  return ContentService.createTextOutput("ok");
}
function autoriserEnvoiEmail() {
  MailApp.getRemainingDailyQuota();
}
