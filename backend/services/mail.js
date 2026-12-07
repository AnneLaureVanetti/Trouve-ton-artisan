// Service d'envoi d'e-mails avec Nodemailer
const nodemailer = require('nodemailer');

// Connexion au serveur SMTP (Ethereal en développement), avec les informations du .env
const transporteur = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

// Envoie le message d'un visiteur à un artisan
exports.envoyerMessage = async (artisan, contact) => {
  const texte = `Bonjour ${artisan.nom_artisan},

Vous avez reçu un nouveau message depuis la plateforme Trouve ton artisan.

Nom : ${contact.nom}
E-mail : ${contact.email}

Message :
${contact.message}`;

  return await transporteur.sendMail({
    from: `"Trouve ton artisan" <${process.env.MAIL_FROM}>`,
    to: artisan.email,
    replyTo: contact.email,
    subject: `[Trouve ton artisan] ${contact.objet}`,
    text: texte
  });
};