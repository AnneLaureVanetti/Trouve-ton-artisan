import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CarteArtisan from "../components/CarteArtisan";
import { getArtisansParCategorie, getCategories } from "../services/api";

function ListeArtisans() {
  const parametres = useParams();
  const id = parametres.id;

  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState("");
  const [nomCategorie, setNomCategorie] = useState("");

  useEffect(() => {
    setErreur("");

    getArtisansParCategorie(id)
      .then((donnees) => setArtisans(donnees))
      .catch((error) => {
        setArtisans([]);
        setErreur(error.message);
      });

    getCategories().then((categories) => {
      let nom = "";

      for (const categorie of categories) {
        if (categorie.id_categorie === Number(id)) {
          nom = categorie.nom_categorie;
        }
      }

      setNomCategorie(nom);
    });
  }, [id]);

  // Titre de la page : le nom de la catégorie, ou un titre par défaut
  let titrePage = "Liste des artisans";
  if (nomCategorie !== "") {
    titrePage = nomCategorie;
  }

  // Titre et description de la page (SEO)
  useEffect(() => {
    document.title = titrePage + " | Trouve ton artisan";

    const description = document.querySelector('meta[name="description"]');
    description.setAttribute(
      "content",
      "Découvrez les artisans de la catégorie " +
        titrePage +
        " en Auvergne-Rhône-Alpes et contactez-les en ligne.",
    );
  }, [titrePage]);

  return (
    <main className="container py-5">
      <h1 className="mb-4">{titrePage}</h1>
      {erreur && <p className="text-danger">{erreur}</p>}

      <ul className="row g-4 list-unstyled mb-0">
        {artisans.map((artisan) => (
          <li key={artisan.id_artisan} className="col-12 col-md-6 col-xl-4">
            <CarteArtisan artisan={artisan} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default ListeArtisans;
