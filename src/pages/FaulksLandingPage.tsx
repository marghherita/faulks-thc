import { useEffect } from "react";
import "./FaulksLandingPage.css";
import Logo from "/src/assets/images/thc-logo-faulks.webp";
import Copertina from "/src/assets/images/faulks-cover.webp";

function FaulksLandingPage() {
  // Sfondo scuro e scorrimento morbido su tutta la pagina, come nell'HTML originale
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      scroll: html.style.scrollBehavior,
      bg: body.style.backgroundColor,
      margin: body.style.margin,
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.style.scrollBehavior = "smooth";
    }
    body.style.backgroundColor = "#050609";
    body.style.margin = "0";
    return () => {
      html.style.scrollBehavior = prev.scroll;
      body.style.backgroundColor = prev.bg;
      body.style.margin = prev.margin;
    };
  }, []);

  const year = new Date().getFullYear();

  return (
    <div className="faulks-landing">
      <div className="grain"></div>
      <header>
        <div className="wrap nav">
          <a className="brand" href="#home" aria-label="Time Haven Club, home">
            <img src={Logo} alt="Logo Time Haven Club" />
            <span>Time Haven Club</span>
          </a>
          <nav aria-label="Navigazione principale">
            <a href="#faulks">Faulks</a>
            <a href="#racconto">Il racconto</a>
            <a href="#novita">Novità</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div>
              <div className="eyebrow">Time Haven Club · Nuovo concept album</div>
              <h1>
                FAULKS<span>Un nuovo racconto</span>
              </h1>
              <p className="hero-copy">
                <strong>Siamo tornati. E abbiamo qualcosa da raccontarvi.</strong>
                <br />
                Dopo una lunga pausa, i Time Haven Club riprendono il proprio percorso con un nuovo
                album: un viaggio tra tempo, memoria, paure e desiderio di ritrovare se stessi.
              </p>
              <div className="actions">
                <a className="button primary" href="#racconto">
                  Scopri il concept
                </a>
                <a className="button" href="#novita">
                  Resta con noi
                </a>
              </div>
            </div>
            <div className="artwork-frame">
              <img
                className="artwork"
                src={Copertina}
                alt="Copertina del concept album FAULKS dei Time Haven Club"
                fetchPriority="high"
                decoding="async"
              />
              <div className="art-label">FAULKS · Copertina ufficiale dell’album</div>
            </div>
          </div>
          <div className="scroll-mark">Scorri per entrare nel racconto</div>
        </section>

        <section className="intro" id="faulks">
          <div className="wrap intro-grid">
            <div>
              <div className="section-kicker">Dove eravamo rimasti?</div>
              <h2>Il tempo ha preso una strada diversa.</h2>
            </div>
            <div>
              <p className="lead">
                Dopo <em>Gathered at Dusk</em>, le recensioni, l'attività live e il ritorno alla
                scrittura, la nostra strada ha incontrato una pausa inattesa.
              </p>
              <p>
                Nel frattempo avevamo scritto un nuovo album e desideravamo presentarlo dal vivo
                prima della pubblicazione. Ma ci siamo dovuti fermare. Non per scelta, ma perché la
                vita ci ha chiesto di farlo.
              </p>
              <p>
                È stato un periodo di silenzio e attesa, ma anche di riflessione. Oggi siamo qui per
                riprenderci il tempo.
              </p>
            </div>
          </div>
        </section>

        <section id="racconto">
          <div className="wrap story">
            <div>
              <div className="section-kicker">Il concept</div>
              <h2>Una vita da rileggere. Una strada per ritrovarsi.</h2>
            </div>
            <div className="story-text">
              <p>
                <strong>FAULKS è il nostro nuovo concept album.</strong>
              </p>
              <p>
                È il racconto di un uomo qualunque che ripercorre la propria vita tra paure,
                rimpianti e piccole gioie, prima di isolarsi, cercando un modo per ritrovare se
                stesso.
              </p>
              <p>
                In una quotidianità fatta di corse contro il tempo, gratificazioni materiali e
                distanza dalla propria essenza, il nostro uomo cerca una via d'uscita. Per lui,
                isolarsi è la strada per ritrovare quell'equilibrio perduto: lo strumento giusto per
                accordare il proprio essere a un mondo che non riesce più a riconoscere.
              </p>
              <div className="quote">“Un uomo tra la folla, invisibile eppure pieno di storie.”</div>
            </div>
          </div>
        </section>

        <section className="italian">
          <div className="wrap">
            <div className="section-kicker">Una nuova voce</div>
            <h2>Per la prima volta, alcune canzoni saranno cantate in italiano.</h2>
            <p>
              Una scelta che avvicina il racconto a chi lo ascolta, senza rinunciare all'identità
              progressive e internazionale del progetto.
            </p>
            <div className="big-note">La stessa identità. Un nuovo modo di raccontarla.</div>
          </div>
        </section>

        <section className="updates" id="novita">
          <div className="wrap">
            <div className="section-kicker">Il viaggio continua</div>
            <h2>Questo è solo l'inizio.</h2>
            <p>
              Condivideremo presto la tracklist, la copertina ufficiale, alcune anteprime di ascolto
              e le date di pubblicazione. Restate con noi: il nuovo capitolo dei Time Haven Club sta
              arrivando.
            </p>
            <div className="update-list">
              <span>Tracklist</span>
              <span>Copertina</span>
              <span>Anteprime di ascolto</span>
              <span>Data di pubblicazione</span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-row">
          <a className="footer-logo" href="#home">
            <img src={Logo} alt="" />
            <small>
              Time Haven Club
              <br />
              FAULKS · Nuovo concept album
            </small>
          </a>
          <p>© {year} Time Haven Club</p>
          <a className="top" href="#home">
            Torna all'inizio ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default FaulksLandingPage;
