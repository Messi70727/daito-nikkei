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
} from "motion/react";
import { useRef } from "react";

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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const sceneOneOpacity = useTransform(scrollYProgress, [0, 0.22, 0.34], [1, 1, 0]);
  const sceneTwoOpacity = useTransform(scrollYProgress, [0.27, 0.42, 0.62, 0.75], [0, 1, 1, 0]);
  const sceneThreeOpacity = useTransform(scrollYProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const sceneOneScale = useTransform(scrollYProgress, [0, 0.34], [0.82, 1.18]);
  const sceneTwoScale = useTransform(scrollYProgress, [0.27, 0.75], [0.78, 1.16]);
  const sceneThreeScale = useTransform(scrollYProgress, [0.68, 1], [0.8, 1.18]);
  const sceneOneX = useTransform(scrollYProgress, [0, 0.34], [90, -130]);
  const sceneTwoX = useTransform(scrollYProgress, [0.27, 0.75], [130, -90]);
  const sceneThreeX = useTransform(scrollYProgress, [0.68, 1], [100, -80]);
  const sceneOneRotate = useTransform(scrollYProgress, [0, 0.34], [-12, 8]);
  const sceneTwoRotate = useTransform(scrollYProgress, [0.27, 0.75], [12, -7]);
  const sceneThreeRotate = useTransform(scrollYProgress, [0.68, 1], [-10, 6]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const oneMainY = useTransform(scrollYProgress, [0, 0.34], [35, -35]);
  const oneMainRotateY = useTransform(scrollYProgress, [0, 0.34], [-12, 8]);
  const oneFloatAX = useTransform(scrollYProgress, [0, 0.34], [-25, 85]);
  const oneFloatAY = useTransform(scrollYProgress, [0, 0.34], [-35, -110]);
  const oneFloatARotate = useTransform(scrollYProgress, [0, 0.34], [-16, 18]);
  const oneFloatBX = useTransform(scrollYProgress, [0, 0.34], [35, -75]);
  const oneFloatBY = useTransform(scrollYProgress, [0, 0.34], [35, 90]);
  const oneFloatBRotate = useTransform(scrollYProgress, [0, 0.34], [12, -18]);
  const twoMainY = useTransform(scrollYProgress, [0.27, 0.75], [45, -40]);
  const twoMainRotateY = useTransform(scrollYProgress, [0.27, 0.75], [14, -9]);
  const twoFloatAX = useTransform(scrollYProgress, [0.27, 0.75], [-35, 80]);
  const twoFloatAY = useTransform(scrollYProgress, [0.27, 0.75], [-50, -100]);
  const twoFloatARotate = useTransform(scrollYProgress, [0.27, 0.75], [15, -20]);
  const twoFloatBX = useTransform(scrollYProgress, [0.27, 0.75], [40, -80]);
  const twoFloatBY = useTransform(scrollYProgress, [0.27, 0.75], [45, 95]);
  const twoFloatBRotate = useTransform(scrollYProgress, [0.27, 0.75], [-12, 17]);
  const threeMainY = useTransform(scrollYProgress, [0.68, 1], [40, -45]);
  const threeMainRotateY = useTransform(scrollYProgress, [0.68, 1], [-14, 9]);
  const threeFloatAX = useTransform(scrollYProgress, [0.68, 1], [-30, 80]);
  const threeFloatAY = useTransform(scrollYProgress, [0.68, 1], [-40, -100]);
  const threeFloatARotate = useTransform(scrollYProgress, [0.68, 1], [-18, 16]);
  const threeFloatBX = useTransform(scrollYProgress, [0.68, 1], [35, -75]);
  const threeFloatBY = useTransform(scrollYProgress, [0.68, 1], [40, 95]);
  const threeFloatBRotate = useTransform(scrollYProgress, [0.68, 1], [13, -16]);

  return (
    <section className="cinematic-section" id="experiencia-cinematografica" ref={sectionRef}>
      <div className="cinematic-sticky">
        <div className="cinematic-topline">
          <span>DAITO NIKKEI</span>
          <span>UNA EXPERIENCIA EN MOVIMIENTO</span>
        </div>
        <div className="cinematic-intro-label">
          <span className="eyebrow-line" />
          DESCUBRE EL UNIVERSO DAITO
        </div>

        <motion.div className="cinematic-scene scene-one" style={reduceMotion ? undefined : { opacity: sceneOneOpacity }}>
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">01 / FRESCURA QUE INSPIRA</span>
            <h2>EL ARTE DEL <em>SALMÓN.</em></h2>
            <p>Texturas, color y equilibrio en cada detalle.</p>
            <span className="scene-index">01 <i /> 03</span>
          </div>
          <motion.div className="cinematic-product product-one" style={reduceMotion ? undefined : { scale: sceneOneScale, x: sceneOneX, rotate: sceneOneRotate }}>
            <motion.div className="product-layer product-main main-one" style={reduceMotion ? undefined : { y: oneMainY, rotateY: oneMainRotateY }} />
            <motion.div className="product-layer product-float float-one-a" style={reduceMotion ? undefined : { x: oneFloatAX, y: oneFloatAY, rotate: oneFloatARotate }} />
            <motion.div className="product-layer product-float float-one-b" style={reduceMotion ? undefined : { x: oneFloatBX, y: oneFloatBY, rotate: oneFloatBRotate }} />
            <span className="product-glow" />
          </motion.div>
          <span className="scene-side-note">JAPANESE CRAFT · PERUVIAN SOUL</span>
        </motion.div>

        <motion.div className="cinematic-scene scene-two" style={reduceMotion ? undefined : { opacity: sceneTwoOpacity }}>
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">02 / EQUILIBRIO PERFECTO</span>
            <h2>UNA NUEVA <em>DIMENSIÓN.</em></h2>
            <p>Una combinación de sabores que despierta los sentidos.</p>
            <span className="scene-index">02 <i /> 03</span>
          </div>
          <motion.div className="cinematic-product product-two" style={reduceMotion ? undefined : { scale: sceneTwoScale, x: sceneTwoX, rotate: sceneTwoRotate }}>
            <motion.div className="product-layer product-main main-two" style={reduceMotion ? undefined : { y: twoMainY, rotateY: twoMainRotateY }} />
            <motion.div className="product-layer product-float float-two-a" style={reduceMotion ? undefined : { x: twoFloatAX, y: twoFloatAY, rotate: twoFloatARotate }} />
            <motion.div className="product-layer product-float float-two-b" style={reduceMotion ? undefined : { x: twoFloatBX, y: twoFloatBY, rotate: twoFloatBRotate }} />
            <span className="product-glow" />
          </motion.div>
          <span className="scene-side-note">TEXTURE · FORM · FLAVOR</span>
        </motion.div>

        <motion.div className="cinematic-scene scene-three" style={reduceMotion ? undefined : { opacity: sceneThreeOpacity }}>
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">03 / EL PLACER DE COMPARTIR</span>
            <h2>EL MOMENTO <em>ES TUYO.</em></h2>
            <p>Déjate llevar por una experiencia hecha para disfrutar.</p>
            <span className="scene-index">03 <i /> 03</span>
          </div>
          <motion.div className="cinematic-product product-three" style={reduceMotion ? undefined : { scale: sceneThreeScale, x: sceneThreeX, rotate: sceneThreeRotate }}>
            <motion.div className="product-layer product-main main-three" style={reduceMotion ? undefined : { y: threeMainY, rotateY: threeMainRotateY }} />
            <motion.div className="product-layer product-float float-three-a" style={reduceMotion ? undefined : { x: threeFloatAX, y: threeFloatAY, rotate: threeFloatARotate }} />
            <motion.div className="product-layer product-float float-three-b" style={reduceMotion ? undefined : { x: threeFloatBX, y: threeFloatBY, rotate: threeFloatBRotate }} />
            <span className="product-glow" />
          </motion.div>
          <span className="scene-side-note">THE ART OF NIKKEI</span>
        </motion.div>

        <div className="cinematic-bottomline">
          <span>DESPLÁZATE PARA EXPLORAR</span>
          <span>SCROLL EXPERIENCE&nbsp;&nbsp; 01 — 03</span>
        </div>
        <motion.div className="cinematic-progress" style={reduceMotion ? undefined : { scaleX: progressScale }} />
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
