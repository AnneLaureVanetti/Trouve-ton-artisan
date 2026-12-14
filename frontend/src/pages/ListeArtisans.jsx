import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getArtisansParCategorie } from '../services/api'
import CarteArtisan from '../components/CarteArtisan'

function ListeArtisans() {
  const parametres = useParams()
  const id = parametres.id

  const [artisans, setArtisans] = useState([])
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setErreur('')

    getArtisansParCategorie(id)
      .then((donnees) => setArtisans(donnees))
      .catch((error) => {
        setArtisans([])
        setErreur(error.message)
      })
  }, [id])

  return (
    <main className="container py-5">
      <h1>Liste des artisans</h1>

      {erreur && <p className="text-danger">{erreur}</p>}

      <ul className="row g-4 list-unstyled mb-0">
        {artisans.map((artisan) => (
          <li key={artisan.id_artisan} className="col-12 col-md-6 col-xl-4">
            <CarteArtisan artisan={artisan} />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default ListeArtisans