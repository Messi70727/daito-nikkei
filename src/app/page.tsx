import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Menu,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Una fusión de culturas",
    description:
      "La esencia japonesa se encuentra con la creatividad y los sabores del Perú.",
  },
  {
    number: "02",
    title: "Cada detalle importa",
    description:
      "Una experiencia pensada para disfrutar con todos los sentidos.",
  },
  {
    number: "03",
    title: "El arte de compartir",
    description:
      "Momentos especiales alrededor de una mesa y una buena experiencia.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a href="#" className="brand">
          <Image
            src="/images/logo-daito.webp"
            alt="Daito Nikkei"
            width={54}
            height={54}
            priority
            className="brand-logo"
          />
          <span className="brand-name">
            DAITO<span>NIKKEI</span>
          </span>
        </a>

        <nav className="desktop-nav">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nuestra esencia</a>
          <a href="#carta">La carta</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#carta" className="nav-order">
          <ShoppingBag size={16} />
          <span>Ordenar</span>
          <ArrowUpRight size={15} />
        </a>

        <a href="#carta" className="mobile-menu" aria-label="Ver carta">
          <Menu size={23} />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            EXPERIENCIA GASTRONÓMICA NIKKEI
          </div>

          <h1>
            THE ART
            <br />
            OF <span>NIKKEI.</span>
          </h1>

          <p className="hero-description">
            Tradición japonesa. Alma peruana.
            <br />
            Una experiencia que merece ser descubierta.
          </p>

          <div className="hero-actions">
            <a href="#carta" className="button-primary">
              DESCUBRIR DAITO
              <ArrowUpRight size={17} />
            </a>
            <a href="#nosotros" className="button-text">
              CONÓCENOS
              <ArrowDown size={15} />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>JAPANESE INSPIRATION · PERUVIAN SOUL</span>
          <span className="hero-index">01 — 03</span>
        </div>

        <div className="hero-vertical">DAITO NIKKEI · CHINCHA</div>
      </section>

      <section className="intro section-padding" id="nosotros">
        <div className="section-label">
          <span>01 / NUESTRA ESENCIA</span>
          <span className="label-line" />
        </div>

        <div className="intro-grid">
          <div>
            <p className="overline">MÁS QUE UNA COMIDA</p>
            <h2>
              EL ENCUENTRO
              <br />
              DE <span>DOS MUNDOS.</span>
            </h2>
          </div>

          <div className="intro-copy">
            <Sparkles size={22} strokeWidth={1.3} />
            <p>
              Daito es un espacio donde la inspiración japonesa y la
              esencia peruana se encuentran para crear algo especial.
              Cada visita es una invitación a descubrir nuevos sabores
              y disfrutar el momento.
            </p>
            <a href="#contacto" className="inline-link">
              DESCUBRE NUESTRA ESENCIA <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="intro-photo">
          <div className="intro-photo-caption">
            <span>DAITO NIKKEI</span>
            <span>THE ART OF FLAVOR</span>
          </div>
        </div>
      </section>

      <section className="experience section-padding">
        <div className="section-label">
          <span>02 / EL UNIVERSO DAITO</span>
          <span className="label-line" />
        </div>

        <div className="experience-heading">
          <h2>
            HECHO PARA
            <br />
            <span>DISFRUTARSE.</span>
          </h2>
          <p>
            Los pequeños detalles construyen las grandes experiencias.
            Descubre lo que hace especial a Daito.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((item) => (
            <article className="experience-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <div className="card-divider" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ArrowUpRight className="card-arrow" size={21} />
            </article>
          ))}
        </div>
      </section>

      <section className="menu-section section-padding" id="carta">
        <div className="menu-background" />
        <div className="menu-content">
          <p className="overline">DESCUBRE NUESTRA PROPUESTA</p>
          <h2>
            TU PRÓXIMO
            <br />
            ANTOJO <span>TE ESPERA.</span>
          </h2>
          <p>
            Estamos preparando nuestra carta digital para que puedas
            descubrir nuestros productos y pedirlos desde donde estés.
          </p>
          <span className="coming-soon">CARTA DIGITAL · PRÓXIMAMENTE</span>
        </div>
      </section>

      <footer className="footer section-padding" id="contacto">
        <div className="footer-top">
          <div className="footer-brand">
            <Image
              src="/images/logo-daito.webp"
              alt="Daito"
              width={65}
              height={65}
            />
            <div>
              <strong>DAITO</strong>
              <span>NIKKEI</span>
            </div>
          </div>
          <p>JAPANESE INSPIRATION. PERUVIAN SOUL.</p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 DAITO NIKKEI. TODOS LOS DERECHOS RESERVADOS.</span>
          <a
            href="https://www.instagram.com/daito_nikkei/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram Daito"
          >
            <Camera size={19} />
            INSTAGRAM
            <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </main>
  );
}

