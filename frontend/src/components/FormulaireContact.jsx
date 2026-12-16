import { useState } from 'react'

function FormulaireContact(props) {
  const idArtisan = props.idArtisan

  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [objet, setObjet] = useState('')
  const [message, setMessage] = useState('')

  function envoyer(event) {
    event.preventDefault()
    // La validation et l'envoi viendront aux étapes suivantes
  }

  return (
    <form onSubmit={envoyer} noValidate>
      <p className="formulaire-info">
        Tous les champs marqués d'un <span aria-hidden="true">*</span> sont obligatoires.
      </p>

      <div className="mb-3">
        <label htmlFor="contact-nom" className="form-label">
          Nom <span className="obligatoire" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="contact-nom"
          className="form-control"
          autoComplete="name"
          aria-required="true"
          maxLength={100}
          value={nom}
          onChange={(event) => setNom(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="contact-email" className="form-label">
          E-mail <span className="obligatoire" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="contact-email"
          className="form-control"
          autoComplete="email"
          aria-required="true"
          maxLength={255}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="contact-objet" className="form-label">
          Objet <span className="obligatoire" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="contact-objet"
          className="form-control"
          aria-required="true"
          maxLength={150}
          value={objet}
          onChange={(event) => setObjet(event.target.value)}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="contact-message" className="form-label">
          Message <span className="obligatoire" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          className="form-control"
          rows="6"
          aria-required="true"
          maxLength={2000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Envoyer
      </button>
    </form>
  )
}

export default FormulaireContact