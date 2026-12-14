import { Routes, Route } from 'react-router'
import Accueil from './pages/Accueil'
import ListeArtisans from './pages/ListeArtisans'
import FicheArtisan from './pages/FicheArtisan'
import PageLegale from './pages/PageLegale'
import Page404 from './pages/Page404'
import Header from './components/Header'
import Footer from './components/Footer'
import Recherche from './pages/Recherche'

function App() {
  return (
    <>
    <Header />
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/categorie/:id" element={<ListeArtisans />} />
      <Route path="/artisan/:id" element={<FicheArtisan />} />
      <Route path="/mentions-legales" element={<PageLegale />} />
      <Route path="/donnees-personnelles" element={<PageLegale />} />
      <Route path="/accessibilite" element={<PageLegale />} />
      <Route path="/cookies" element={<PageLegale />} />
      <Route path="/recherche" element={<Recherche />} />
      <Route path="*" element={<Page404 />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App