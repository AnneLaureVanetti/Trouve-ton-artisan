import { Link } from "react-router";
import Etoiles from "./Etoiles";

function CarteArtisan(props) {
  const artisan = props.artisan;

  return (
    <article className="carte-artisan position-relative d-flex align-items-center justify-content-between gap-3">
      <div className="carte-artisan-infos">
        <h2 className="carte-artisan-nom">{artisan.nom_artisan}</h2>
        <Etoiles note={artisan.note} />
        <p className="carte-artisan-info">
          {artisan.specialite.nom_specialite}
        </p>
        <p className="carte-artisan-info">{artisan.ville}</p>
      </div>

      <Link
        to={"/artisan/" + artisan.id_artisan}
        className="carte-artisan-lien stretched-link"
      >
        Voir la fiche
        <span className="visually-hidden"> de {artisan.nom_artisan}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          className="bi bi-arrow-right"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
          />
        </svg>
      </Link>
    </article>
  );
}

export default CarteArtisan;
