import { Link, NavLink } from 'react-router'
import logo from '../assets/logo.png'

function Header() {
  return (
    <header className="header">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/">
          <img src={logo} alt="Trouve ton artisan - Accueil" className="logo" />
        </Link>

        <nav aria-label="Catégories d'artisans">
          <ul className="menu">
            <li><NavLink to="/categorie/1">Bâtiment</NavLink></li>
            <li><NavLink to="/categorie/2">Services</NavLink></li>
            <li><NavLink to="/categorie/3">Fabrication</NavLink></li>
            <li><NavLink to="/categorie/4">Alimentation</NavLink></li>
          </ul>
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