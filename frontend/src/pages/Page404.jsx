import { useEffect } from "react";
import { Link } from "react-router";
import image404 from "../assets/images/page-404.svg";

function Page404() {
  // Titre et description de la page (SEO)
  useEffect(() => {
    document.title = "Page introuvable | Trouve ton artisan";

    const description = document.querySelector('meta[name="description"]');
    description.setAttribute(
      "content",
      "La page demandée n'existe pas ou a été déplacée.",
    );
  }, []);

  return (
    <main className="container py-5">
      <div className="page-message">
        <h1 className="page-titre">Oups ! Cette page n'existe pas.</h1>
        <img src={image404} alt="" className="page-message-image" />
        <Link to="/" className="btn btn-primary btn-retour">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}

export default Page404;
