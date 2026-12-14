import { useEffect, useState } from "react"; // NOUVEAU
import { Link, NavLink } from "react-router";
import { getCategories } from "../services/api"; // NOUVEAU
import logo from "../assets/logo.png";

function Header() {
  //  la mémoire du composant
  const [categories, setCategories] = useState([]);
  const [erreur, setErreur] = useState("");
  const [menuOuvert, setMenuOuvert] = useState(false);

  // appel à l'API au premier affichage
  useEffect(() => {
    getCategories()
      .then((donnees) => setCategories(donnees))
      .catch(() => setErreur("Le menu est momentanément indisponible."));
  }, []);
  function fermerMenu() {
    setMenuOuvert(false);
  }

  let classeNavigation;
  if (menuOuvert) {
    classeNavigation = "navigation ouverte";
  } else {
    classeNavigation = "navigation";
  }

  return (
    <header className="header">
      <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
        <Link to="/">
          <img src={logo} alt="Trouve ton artisan - Accueil" className="logo" />
        </Link>

        <button
          type="button"
          className="btn-menu d-xl-none"
          aria-expanded={menuOuvert}
          aria-controls="menu-principal"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-list"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
            />
          </svg>
          Menu
        </button>

        <nav
          id="menu-principal"
          className={classeNavigation}
          aria-label="Catégories d'artisans"
        >
          {/* les liens sont fabriqués à partir des données de l'API */}
          <button
            type="button"
            className="btn-fermer d-xl-none"
            onClick={fermerMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              className="bi bi-x-lg"
              viewBox="0 0 16 16"
            >
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
            </svg>
            Fermer
          </button>
          <ul className="menu">
            {categories.map((categorie) => (
              <li key={categorie.id_categorie}>
                <NavLink
                  to={`/categorie/${categorie.id_categorie}`}
                  onClick={fermerMenu}
                >
                  {categorie.nom_categorie}
                </NavLink>
              </li>
            ))}
          </ul>
          {erreur && <p className="text-danger mb-0">{erreur}</p>}
        </nav>

        {menuOuvert && (
          <div className="voile d-xl-none" onClick={fermerMenu}></div>
        )}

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
  );
}

export default Header;
