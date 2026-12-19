import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import CarteArtisan from '../components/CarteArtisan'
import { rechercherArtisans } from '../services/api'

function Recherche() {
  const [parametres] = useSearchParams()
  const nom = parametres.get('nom')

  const [artisans, setArtisans] = useState([])
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    setErreur('')
    setChargement(true)

    rechercherArtisans(nom)
      .then((donnees) => setArtisans(donnees))
      .catch((error) => {
        setArtisans([])
        setErreur(error.message)
      })
      .finally(() => setChargement(false))
  }, [nom])

  // Titre et description de la page (SEO)
  useEffect(() => {
    document.title = 'Résultats pour « ' + nom + ' » | Trouve ton artisan'

    const description = document.querySelector('meta[name="description"]')
    description.setAttribute(
      'content',
      'Résultats de la recherche d\'artisans en Auvergne-Rhône-Alpes.'
    )
  }, [nom])

  // Message si la recherche ne donne aucun résultat
  let aucunResultat = false
  if (chargement === false && erreur === '' && artisans.length === 0) {
    aucunResultat = true
  }

  return (
    <main className="container py-5">
      <h1 className="mb-4">Résultats pour « {nom} »</h1>

      {erreur && <p className="text-danger">{erreur}</p>}

      {aucunResultat && <p>Aucun artisan ne correspond à votre recherche.</p>}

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

export default Recherche