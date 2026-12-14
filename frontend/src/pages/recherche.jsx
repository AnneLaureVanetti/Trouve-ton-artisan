import { useSearchParams } from 'react-router'

function Recherche() {
  const [parametres] = useSearchParams()
  const nom = parametres.get('nom')

  return (
    <main>
      <h1>Résultats pour « {nom} »</h1>
    </main>
  )
}

export default Recherche