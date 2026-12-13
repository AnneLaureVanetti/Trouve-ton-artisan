import { useEffect, useState } from 'react' // NOUVEAU
import { Link, NavLink } from 'react-router'
import { getCategories } from '../services/api' // NOUVEAU
import logo from '../assets/logo.png'

function Header() {
  // NOUVEAU : la mémoire du composant
  const [categories, setCategories] = useState([])
  const [erreur, setErreur] = useState('')

  // NOUVEAU : appel à l'API au premier affichage
  useEffect(() => {
    getCategories()
      .then((donnees) => setCategories(donnees))
      .catch(() => setErreur('Le menu est momentanément indisponible.'))
  }, [])

  return (
    <header className="header">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/">
          <img src={logo} alt="Trouve ton artisan - Accueil" className="logo" />
        </Link>

        <nav aria-label="Catégories d'artisans">
          {/* NOUVEAU : les liens sont fabriqués à partir des données de l'API */}
          <ul className="menu">
            {categories.map((categorie) => (
              <li key={categorie.id_categorie}>
                <NavLink to={`/categorie/${categorie.id_categorie}`}>
                  {categorie.nom_categorie}
                </NavLink>
              </li>
            ))}
          </ul>
          {erreur && <p className="text-danger mb-0">{erreur}</p>}
        </nav>

        <form className="recherche" role="search">
          <label htmlFor="recherche" className="visually-hidden">
            Rechercher un artisan
          </label>
          <input
            type="search"
            id="recherche"
            className="form-control"
            placeholder="Rechercher un artisan"
          />
        </form>
      </div>
    </header>
  )
}

export default Header