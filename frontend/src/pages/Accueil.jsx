function Accueil() {
  return (
    <main>
      <section className="etapes">
        <div className="container">
          <h1 className="etapes-titre">Comment trouver mon artisan ?</h1>

          <ol className="row g-4 etapes-liste">
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">1</span>
                <p>Choisir la catégorie d'artisanat dans le menu.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">2</span>
                <p>Choisir un artisan.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">3</span>
                <p>Le contacter via le formulaire de contact.</p>
              </div>
            </li>
            <li className="col-12 col-md-6 col-xl-3">
              <div className="etape">
                <span className="etape-numero" aria-hidden="true">4</span>
                <p>Une réponse sera apportée sous 48h.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </main>
  )
}

export default Accueil