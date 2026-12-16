// Adresse et clé de l'API, lues dans le fichier .env
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// Fonction commune pour toutes les requêtes GET
async function get(chemin) {
  const reponse = await fetch(`${API_URL}${chemin}`, {
    headers: { "x-api-key": API_KEY },
  });

  const donnees = await reponse.json();

  if (!reponse.ok) {
    throw new Error(donnees.message);
  }

  return donnees;
}

// Liste des catégories (menu du header)
export function getCategories() {
  return get("/categories");
}

// Les 3 artisans du mois (page d'accueil)
export function getTopArtisans() {
  return get("/artisans/top");
}

// Les artisans d'une catégorie (page liste)
export function getArtisansParCategorie(id) {
  return get("/artisans/categorie/" + id);
}

// Recherche d'artisans par nom (barre de recherche du header)
export function rechercherArtisans(nom) {
  return get("/artisans/recherche?nom=" + encodeURIComponent(nom));
}

// Le détail d'un artisan (fiche artisan)
export function getArtisan(id) {
  return get("/artisans/" + id);
}

// Envoi du formulaire de contact à un artisan
export async function envoyerContact(id, contact) {
  const reponse = await fetch(API_URL + "/artisans/" + id + "/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify(contact),
  });

  const donnees = await reponse.json();

  if (!reponse.ok) {
    throw new Error(donnees.message);
  }

  return donnees;
}
