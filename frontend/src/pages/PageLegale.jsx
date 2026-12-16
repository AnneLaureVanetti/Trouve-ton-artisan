import { useEffect } from "react";
import { Link } from "react-router";
import imageConstruction from "../assets/images/construction.svg";

function PageLegale(props) {
  const titre = props.titre;

  // Titre et description de la page (SEO)
  useEffect(() => {
    document.title = titre + " | Trouve ton artisan";

    const description = document.querySelector('meta[name="description"]');
    description.setAttribute(
      "content",
      titre + " du site Trouve ton artisan. Page en cours de rédaction.",
    );
  }, [titre]);

  return (
    <main className="container py-5">
      <h1 className="page-titre">{titre}</h1>

      <div className="page-message">
        <h2 className="page-message-titre">Page en construction</h2>
        <p>Le contenu de cette page sera bientôt disponible.</p>
        <img src={imageConstruction} alt="" className="page-message-image" />
        <Link to="/" className="btn btn-primary btn-retour">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}

export default PageLegale;
