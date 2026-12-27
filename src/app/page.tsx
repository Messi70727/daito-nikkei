"use client";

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
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import { useRef, useState } from "react";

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

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CinematicExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [frame, setFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return;
    const nextFrame = Math.min(8, Math.max(0, Math.round(latest * 8)));
    setFrame((current) => (current === nextFrame ? current : nextFrame));
  });

  const objectScale = useTransform(scrollYProgress, [0, 0.42, 1], [0.72, 1.08, 1.22]);
  const objectX = useTransform(scrollYProgress, [0, 0.5, 1], [170, 0, -115]);
  const objectY = useTransform(scrollYProgress, [0, 0.5, 1], [85, -10, -65]);
  const objectRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [18, -8, 14]);
  const objectRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-28, 8, 30]);
  const objectRotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 3, 9]);
  const shadowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.62, 1.12, 1.35]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.22, 0.48, 0.16]);
  const backgroundWarmth = useTransform(scrollYProgress, [0, 0.48, 1], [0.15, 0.8, 0.3]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const row = Math.floor(frame / 3);
  const column = frame % 3;
  const framePosition = `${column * 50}% ${row * 50}%`;

  return (
    <section
      className="cinematic-section"
      id="experiencia-cinematografica"
      ref={sectionRef}
    >
      <div className="cinematic-sticky">
        <div className="cinematic-backdrop cinematic-backdrop-base" />
        <motion.div
          className="cinematic-backdrop cinematic-backdrop-glow"
          style={reduceMotion ? undefined : { opacity: backgroundWarmth }}
        />
        <div className="cinematic-light cinematic-light-left" />
        <div className="cinematic-light cinematic-light-right" />

        <div className="cinematic-topline">
          <span>DAITO NIKKEI</span>
          <span>THE ART OF NIKKEI</span>
        </div>

        <div className="cinematic-product-stage">
          <motion.div
            className="sushi-shadow"
            style={
              reduceMotion
                ? undefined
                : { scaleX: shadowScale, opacity: shadowOpacity }
            }
          />
          <motion.div
            className="sushi-object"
            style={
              reduceMotion
                ? undefined
                : {
                    scale: objectScale,
                    x: objectX,
                    y: objectY,
                    rotateX: objectRotateX,
                    rotateY: objectRotateY,
                    rotateZ: objectRotateZ,
                  }
            }
          >
            <div
              className="sushi-sprite-frame"
              style={{ backgroundPosition: framePosition }}
              role="img"
              aria-label="Nigiri de salmón sujeto por palitos de madera, visto en distintas perspectivas"
            />
          </motion.div>

          <motion.div
            className="cinematic-particle particle-one"
            style={reduceMotion ? undefined : { y: objectY, x: objectX }}
          />
          <motion.div
            className="cinematic-particle particle-two"
            style={reduceMotion ? undefined : { y: objectY, x: objectX }}
          />
          <motion.div
            className="cinematic-particle particle-three"
            style={reduceMotion ? undefined : { y: objectY, x: objectX }}
          />
          <div className="cinematic-particle particle-four" />
          <div className="cinematic-particle particle-five" />
        </div>

        <div className="cinematic-scene-copy">
          <span className="scene-kicker">01 / EXPERIENCIA NIKKEI</span>
          <h2>NIGIRI <em>SALMÓN</em></h2>
          <p>Frescura en cada bocado.</p>
        </div>

        <div className="cinematic-side-note">
          <span>01</span>
          <i />
          <span>09</span>
        </div>

        <div className="cinematic-bottomline">
          <span>DESLIZA PARA EXPLORAR</span>
          <span>UNA NUEVA PERSPECTIVA</span>
        </div>
        <motion.div
          className="cinematic-progress"
          style={reduceMotion ? undefined : { scaleX: progressScale }}
        />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a href="#inicio" className="brand">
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

      <section className="hero-static" id="inicio">
        <div className="hero-static-image" />
        <div className="hero-static-overlay" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            EXPERIENCIA GASTRONÓMICA NIKKEI
          </div>
          <h1>THE ART<br />OF <span>NIKKEI.</span></h1>
          <p className="hero-description">
            Tradición japonesa. Alma peruana.<br />
            Una experiencia que merece ser descubierta.
          </p>
          <div className="hero-actions">
            <a href="#experiencia-cinematografica" className="button-primary">
              DESCUBRIR DAITO <ArrowUpRight size={17} />
            </a>
            <a href="#nosotros" className="button-text">
              CONÓCENOS <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>JAPANESE INSPIRATION · PERUVIAN SOUL</span>
          <span className="hero-index">01 — 03</span>
        </div>
        <div className="hero-vertical">DAITO NIKKEI · CHINCHA</div>
      </section>

      <CinematicExperience />

      <section className="intro section-padding" id="nosotros">
        <div className="section-label">
          <span>01 / NUESTRA ESENCIA</span>
          <span className="label-line" />
        </div>

        <div className="intro-grid">
          <Reveal>
            <p className="overline">MÁS QUE UNA COMIDA</p>
            <h2>
              EL ENCUENTRO
              <br />
              DE <span>DOS MUNDOS.</span>
            </h2>
          </Reveal>

          <Reveal className="intro-copy" delay={0.15}>
            <Sparkles size={22} strokeWidth={1.3} />
            <p>
              Daito es un espacio donde la inspiración japonesa y la esencia
              peruana se encuentran para crear algo especial. Cada visita es
              una invitación a descubrir nuevos sabores y disfrutar el momento.
            </p>
            <a href="#contacto" className="inline-link">
              DESCUBRE NUESTRA ESENCIA <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="intro-photo">
          <div className="intro-photo-image" />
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
          <Reveal>
            <h2>
              HECHO PARA
              <br />
              <span>DISFRUTARSE.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              Los pequeños detalles construyen las grandes experiencias.
              Descubre lo que hace especial a Daito.
            </p>
          </Reveal>
        </div>

        <div className="experience-grid">
          {experiences.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.12}>
              <article className="experience-card">
                <span className="card-number">{item.number}</span>
                <div className="card-divider" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ArrowUpRight className="card-arrow" size={21} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="menu-section section-padding" id="carta">
        <div className="menu-background" />
        <Reveal className="menu-content">
          <p className="overline">DESCUBRE NUESTRA PROPUESTA</p>
          <h2>
            TU PRÓXIMO
            <br />
            ANTOJO <span>TE ESPERA.</span>
          </h2>
          <p>
            Estamos preparando nuestra carta digital para que puedas descubrir
            nuestros productos y pedirlos desde donde estés.
          </p>
          <span className="coming-soon">CARTA DIGITAL · PRÓXIMAMENTE</span>
        </Reveal>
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
