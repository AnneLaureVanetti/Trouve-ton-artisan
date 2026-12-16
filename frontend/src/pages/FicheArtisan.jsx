import { useEffect, useState } from "react";
import Etoiles from "../components/Etoiles";
import { getArtisan } from "../services/api";
import { Link, useParams } from "react-router";
import FormulaireContact from "../components/FormulaireContact";
import imageBatiment from "../assets/images/batiment.jpg";
import imageServices from "../assets/images/services.jpg";
import imageFabrication from "../assets/images/fabrication.jpg";
import imageAlimentation from "../assets/images/alimentation.jpg";

function FicheArtisan() {
  const parametres = useParams();
  const id = parametres.id;

  const [artisan, setArtisan] = useState(null);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    setErreur("");

    getArtisan(id)
      .then((donnees) => setArtisan(donnees))
      .catch((error) => {
        setArtisan(null);
        setErreur(error.message);
      });
  }, [id]);
  // Titre et description de la page (SEO)
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');

    if (artisan === null) {
      document.title = "Fiche artisan | Trouve ton artisan";
      return;
    }

    document.title = artisan.nom_artisan + " | Trouve ton artisan";

    description.setAttribute(
      "content",
      artisan.nom_artisan +
        ", " +
        artisan.specialite.nom_specialite.toLowerCase() +
        " à " +
        artisan.ville +
        ". Consultez sa fiche et contactez-le en ligne.",
    );
  }, [artisan]);

  // Si l'artisan n'a pas pu être chargé
  if (erreur !== "") {
    return (
      <main className="container py-5">
        <h1 className="mb-4">Fiche artisan</h1>
        <p className="text-danger">{erreur}</p>
      </main>
    );
  }

  // Pendant le chargement
  if (artisan === null) {
    return (
      <main className="container py-5">
        <p>Chargement…</p>
      </main>
    );
  }
  // Image selon la catégorie de l'artisan
  // (ids de la base : 1 Bâtiment, 2 Services, 3 Fabrication, 4 Alimentation)
  const idCategorie = artisan.specialite.categorie.id_categorie;

  let image = imageBatiment;
  if (idCategorie === 2) {
    image = imageServices;
  } else if (idCategorie === 3) {
    image = imageFabrication;
  } else if (idCategorie === 4) {
    image = imageAlimentation;
  }

  return (
    <main className="container py-4">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Accueil</Link>
          </li>
          <li className="breadcrumb-item">
            <Link
              to={"/categorie/" + artisan.specialite.categorie.id_categorie}
            >
              {artisan.specialite.categorie.nom_categorie}
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {artisan.nom_artisan}
          </li>
        </ol>
      </nav>

      <div className="row g-5 mt-0">
        {/* Colonne de gauche : présentation de l'artisan */}
        <div className="col-12 col-lg-7">
          <div className="row g-4">
            <div className="col-12 col-md-5">
              <img src={image} alt="" className="fiche-image" />
            </div>

            <div className="col-12 col-md-7">
              <h1 className="fiche-nom">{artisan.nom_artisan}</h1>
              <Etoiles note={artisan.note} />
              <p className="fiche-info">{artisan.specialite.nom_specialite}</p>
              <p className="fiche-info">{artisan.ville}</p>

              {artisan.site_web && (
                <p className="fiche-info">
                  Site web :<br />
                  <a
                    href={artisan.site_web}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {artisan.site_web.replace("https://", "")}
                    <span className="visually-hidden"> (nouvel onglet)</span>
                  </a>
                </p>
              )}
            </div>
          </div>

          <section className="mt-5">
            <h2 className="fiche-sous-titre">À propos</h2>
            <p>{artisan.a_propos}</p>
          </section>
        </div>

        {/* Colonne de droite : formulaire de contact */}
        <div className="col-12 col-lg-5">
          <section className="fiche-contact">
            <h2 className="fiche-sous-titre">Formulaire de contact</h2>
            <FormulaireContact idArtisan={artisan.id_artisan} />
          </section>
        </div>
      </div>
    </main>
  );
}

export default FicheArtisan;
