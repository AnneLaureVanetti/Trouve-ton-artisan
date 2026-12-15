import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Etoiles from '../components/Etoiles'
import { getArtisan } from '../services/api'

function FicheArtisan() {
  const parametres = useParams()
  const id = parametres.id

  const [artisan, setArtisan] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setErreur('')

    getArtisan(id)
      .then((donnees) => setArtisan(donnees))
      .catch((error) => {
        setArtisan(null)
        setErreur(error.message)
      })
  }, [id])

  // Si l'artisan n'a pas pu être chargé
  if (erreur !== '') {
    return (
      <main className="container py-5">
        <h1 className="mb-4">Fiche artisan</h1>
        <p className="text-danger">{erreur}</p>
      </main>
    )
  }

  // Pendant le chargement
  if (artisan === null) {
    return (
      <main className="container py-5">
        <p>Chargement…</p>
      </main>
    )
  }

  return (
    <main className="container py-5">
      <h1>{artisan.nom_artisan}</h1>
      <Etoiles note={artisan.note} />
      <p>{artisan.specialite.nom_specialite}</p>
      <p>{artisan.ville}</p>

      <h2>À propos</h2>
      <p>{artisan.a_propos}</p>

      {artisan.site_web && (
        <a href={artisan.site_web} target="_blank" rel="noopener noreferrer">
          Visiter le site web
          <span className="visually-hidden"> (nouvel onglet)</span>
        </a>
      )}
    </main>
  )
}

export default FicheArtisan