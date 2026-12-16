import { useState } from "react";
import isEmail from "validator/lib/isEmail";
import { envoyerContact } from "../services/api";

// Vérifie les champs du formulaire, avec les mêmes règles que l'API.
// Renvoie un objet contenant un message d'erreur pour chaque champ invalide.
function validerContact(nom, email, objet, message) {
  const erreurs = {};

  const nomPropre = nom.trim();
  if (nomPropre.length < 2 || nomPropre.length > 100) {
    erreurs.nom = "Le nom doit contenir entre 2 et 100 caractères.";
  }

  const emailPropre = email.trim();
  if (
    emailPropre.length < 5 ||
    emailPropre.length > 255 ||
    !isEmail(emailPropre)
  ) {
    erreurs.email = "L'adresse e-mail est invalide.";
  }

  const objetPropre = objet.trim();
  if (objetPropre.length < 2 || objetPropre.length > 150) {
    erreurs.objet =
      "L'objet doit contenir entre 2 et 150 caractères, sur une seule ligne.";
  }

  const messagePropre = message.trim();
  if (messagePropre.length < 10 || messagePropre.length > 2000) {
    erreurs.message = "Le message doit contenir entre 10 et 2000 caractères.";
  }

  return erreurs;
}

function FormulaireContact(props) {
  const idArtisan = props.idArtisan;

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [objet, setObjet] = useState("");
  const [message, setMessage] = useState("");
  const [erreurs, setErreurs] = useState({});
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [messageSucces, setMessageSucces] = useState("");
  const [erreurEnvoi, setErreurEnvoi] = useState("");

  function envoyer(event) {
    event.preventDefault();

    const nouvellesErreurs = validerContact(nom, email, objet, message);
    setErreurs(nouvellesErreurs);

    // S'il y a au moins une erreur, on n'envoie rien
    if (Object.keys(nouvellesErreurs).length > 0) {
      return;
    }

    setEnvoiEnCours(true);
    setMessageSucces("");
    setErreurEnvoi("");

    const contact = {
      nom: nom.trim(),
      email: email.trim(),
      objet: objet.trim(),
      message: message.trim(),
    };

    envoyerContact(idArtisan, contact)
      .then((donnees) => {
        setMessageSucces(donnees.message);
        // On vide le formulaire après un envoi réussi
        setNom("");
        setEmail("");
        setObjet("");
        setMessage("");
      })
      .catch((error) => setErreurEnvoi(error.message))
      .finally(() => setEnvoiEnCours(false));
  }

  return (
    <form onSubmit={envoyer} noValidate>
      <p className="formulaire-info">
        Tous les champs marqués d'un <span aria-hidden="true">*</span> sont
        obligatoires.
      </p>

      <div className="mb-3">
        <label htmlFor="contact-nom" className="form-label">
          Nom{" "}
          <span className="obligatoire" aria-hidden="true">
            *
          </span>
        </label>
        <input
          type="text"
          id="contact-nom"
          className={erreurs.nom ? "form-control is-invalid" : "form-control"}
          autoComplete="name"
          aria-required="true"
          aria-invalid={erreurs.nom ? "true" : "false"}
          aria-describedby={erreurs.nom ? "erreur-nom" : undefined}
          maxLength={100}
          value={nom}
          onChange={(event) => setNom(event.target.value)}
        />
        {erreurs.nom && (
          <p id="erreur-nom" className="message-erreur">
            {/* icône exclamation-circle */}
            {erreurs.nom}
          </p>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="contact-email" className="form-label">
          E-mail{" "}
          <span className="obligatoire" aria-hidden="true">
            *
          </span>
        </label>
        <input
          type="email"
          id="contact-email"
          className={erreurs.email ? "form-control is-invalid" : "form-control"}
          autoComplete="email"
          aria-required="true"
          aria-invalid={erreurs.email ? "true" : "false"}
          aria-describedby={erreurs.email ? "erreur-email" : undefined}
          maxLength={255}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {erreurs.email && (
          <p id="erreur-email" className="message-erreur">
            {/* icône exclamation-circle */}
            {erreurs.email}
          </p>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="contact-objet" className="form-label">
          Objet{" "}
          <span className="obligatoire" aria-hidden="true">
            *
          </span>
        </label>
        <input
          type="text"
          id="contact-objet"
          className={erreurs.objet ? "form-control is-invalid" : "form-control"}
          aria-required="true"
          aria-invalid={erreurs.objet ? "true" : "false"}
          aria-describedby={erreurs.objet ? "erreur-objet" : undefined}
          maxLength={150}
          value={objet}
          onChange={(event) => setObjet(event.target.value)}
        />
        {erreurs.objet && (
          <p id="erreur-objet" className="message-erreur">
            {/* icône exclamation-circle */}
            {erreurs.objet}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="contact-message" className="form-label">
          Message{" "}
          <span className="obligatoire" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          className={
            erreurs.message ? "form-control is-invalid" : "form-control"
          }
          rows="6"
          aria-required="true"
          aria-invalid={erreurs.message ? "true" : "false"}
          aria-describedby={erreurs.message ? "erreur-message" : undefined}
          maxLength={2000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        ></textarea>
        {erreurs.message && (
          <p id="erreur-message" className="message-erreur">
            {/* icône exclamation-circle */}
            {erreurs.message}
          </p>
        )}
      </div>
      {messageSucces && (
        <div className="alert alert-success" role="status">
          {messageSucces}
        </div>
      )}

      {erreurEnvoi && (
        <div className="alert alert-danger" role="alert">
          {erreurEnvoi}
        </div>
      )}
      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={envoiEnCours}
      >
        {envoiEnCours ? "Envoi en cours…" : "Envoyer"}
      </button>
    </form>
  );
}

export default FormulaireContact;
