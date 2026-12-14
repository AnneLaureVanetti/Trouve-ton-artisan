import { useEffect, useState } from 'react'
import { getTopArtisans } from '../services/api'
import Etoiles from '../components/Etoiles'

function Accueil() {
const [artisans, setArtisans] = useState([])
const [erreur, setErreur] = useState('')

useEffect(() => {
  getTopArtisans()
    .then((donnees) => setArtisans(donnees))
    .catch(() => setErreur('Les artisans du mois sont momentanément indisponibles.'))
}, [])
  
  return (
    <main>
      <section className="etapes">
        <div className="container">
          <h1 className="etapes-titre">Comment trouver mon artisan ?</h1>

          <ol className="row g-4 etapes-liste">
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">1</span>
                <p>Choisir la catégorie d'artisanat dans le menu.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">2</span>
                <p>Choisir un artisan.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">3</span>
                <p>Le contacter via le formulaire de contact.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">4</span>
                <p>Une réponse sera apportée sous 48h.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="artisans-mois">
  <div className="container">
    <h2 className="artisans-mois-titre">Les trois artisans du mois</h2>

    {erreur && <p className="text-danger">{erreur}</p>}

    <ul>
      {artisans.map((artisan) => (
        <li key={artisan.id_artisan}>{artisan.nom_artisan} 
          <Etoiles note={artisan.note} />
        </li>
      ))}
    </ul>
  </div>
</section>
    </main>
  )
}

export default Accueil