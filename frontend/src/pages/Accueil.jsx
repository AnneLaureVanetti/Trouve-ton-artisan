import { useEffect, useState } from "react";
import { getTopArtisans } from "../services/api";
import CarteArtisan from "../components/CarteArtisan";

function Accueil() {
  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    getTopArtisans()
      .then((donnees) => setArtisans(donnees))
      .catch(() =>
        setErreur("Les artisans du mois sont momentanément indisponibles."),
      );
  }, []);

  // Titre et description de la page (SEO)
  useEffect(() => {
    document.title = "Accueil | Trouve ton artisan";

    const description = document.querySelector('meta[name="description"]');
    description.setAttribute(
      "content",
      "Trouvez un artisan qualifié en Auvergne-Rhône-Alpes : bâtiment, services, fabrication et alimentation. Contactez-le directement en ligne.",
    );
  }, []);

  return (
    <main>
      <section className="etapes">
        <div className="container">
          <h1 className="etapes-titre">Comment trouver mon artisan ?</h1>

          <ol className="row g-4 etapes-liste">
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">
                  1
                </span>
                <p>Choisir la catégorie d'artisanat dans le menu.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">
                  2
                </span>
                <p>Choisir un artisan.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">
                  3
                </span>
                <p>Le contacter via le formulaire de contact.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">
                  4
                </span>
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

          <ul className="row g-4 list-unstyled mb-0">
            {artisans.map((artisan) => (
              <li key={artisan.id_artisan} className="col-12 col-md-6 col-xl-4">
                <CarteArtisan artisan={artisan} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Accueil;
