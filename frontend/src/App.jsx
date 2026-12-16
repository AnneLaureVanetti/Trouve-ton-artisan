import { Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import ListeArtisans from "./pages/ListeArtisans";
import FicheArtisan from "./pages/FicheArtisan";
import PageLegale from "./pages/PageLegale";
import Page404 from "./pages/Page404";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Recherche from "./pages/Recherche";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/categorie/:id" element={<ListeArtisans />} />
        <Route path="/artisan/:id" element={<FicheArtisan />} />
        <Route
          path="/mentions-legales"
          element={<PageLegale titre="Mentions légales" />}
        />
        <Route
          path="/donnees-personnelles"
          element={<PageLegale titre="Données personnelles" />}
        />
        <Route
          path="/accessibilite"
          element={<PageLegale titre="Accessibilité" />}
        />
        <Route path="/cookies" element={<PageLegale titre="Cookies" />} />
        <Route path="/recherche" element={<Recherche />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
