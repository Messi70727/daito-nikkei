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

  const sceneOneOpacity = useTransform(scrollYProgress, [0, 0.24, 0.37], [1, 1, 0]);
  const sceneTwoOpacity = useTransform(scrollYProgress, [0.29, 0.43, 0.64, 0.77], [0, 1, 1, 0]);
  const sceneThreeOpacity = useTransform(scrollYProgress, [0.69, 0.83, 1], [0, 1, 1]);
  const sceneOneScale = useTransform(scrollYProgress, [0, 0.37], [0.78, 1.13]);
  const sceneTwoScale = useTransform(scrollYProgress, [0.29, 0.77], [0.76, 1.14]);
  const sceneThreeScale = useTransform(scrollYProgress, [0.69, 1], [0.78, 1.13]);
  const sceneOneX = useTransform(scrollYProgress, [0, 0.37], [150, -100]);
  const sceneTwoX = useTransform(scrollYProgress, [0.29, 0.77], [-130, 90]);
  const sceneThreeX = useTransform(scrollYProgress, [0.69, 1], [130, -100]);
  const sceneOneRotateY = useTransform(scrollYProgress, [0, 0.37], [-18, 13]);
  const sceneTwoRotateY = useTransform(scrollYProgress, [0.29, 0.77], [17, -13]);
  const sceneThreeRotateY = useTransform(scrollYProgress, [0.69, 1], [-16, 12]);
  const sceneOneRotateZ = useTransform(scrollYProgress, [0, 0.37], [-7, 5]);
  const sceneTwoRotateZ = useTransform(scrollYProgress, [0.29, 0.77], [6, -5]);
  const sceneThreeRotateZ = useTransform(scrollYProgress, [0.69, 1], [-6, 5]);
  const sceneOneY = useTransform(scrollYProgress, [0, 0.37], [45, -25]);
  const sceneTwoY = useTransform(scrollYProgress, [0.29, 0.77], [55, -35]);
  const sceneThreeY = useTransform(scrollYProgress, [0.69, 1], [40, -25]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="cinematic-section" id="experiencia-cinematografica" ref={sectionRef}>
      <div className="cinematic-sticky">
        <motion.div className="cinematic-backdrop backdrop-one" style={reduceMotion ? undefined : { opacity: sceneOneOpacity }} />
        <motion.div className="cinematic-backdrop backdrop-two" style={reduceMotion ? undefined : { opacity: sceneTwoOpacity }} />
        <motion.div className="cinematic-backdrop backdrop-three" style={reduceMotion ? undefined : { opacity: sceneThreeOpacity }} />

        <div className="cinematic-topline">
          <span>DAITO NIKKEI</span>
          <span>UNA EXPERIENCIA EN MOVIMIENTO</span>
        </div>

        <motion.div className="cinematic-scene scene-one" style={reduceMotion ? undefined : { opacity: sceneOneOpacity }}>
          <motion.img
            className="cinematic-food-photo food-one"
            src="https://images.pexels.com/photos/7717542/pexels-photo-7717542.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Nigiri de salmón sostenido con palitos"
            style={reduceMotion ? undefined : { scale: sceneOneScale, x: sceneOneX, y: sceneOneY, rotateY: sceneOneRotateY, rotateZ: sceneOneRotateZ }}
            draggable="false"
          />
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">01 / REFERENCIA VISUAL</span>
            <h2>NIGIRI <em>SALMÓN</em></h2>
            <p>Una pieza, todo el protagonismo.</p>
          </div>
          <span className="scene-index">01 <i /> 03</span>
        </motion.div>

        <motion.div className="cinematic-scene scene-two" style={reduceMotion ? undefined : { opacity: sceneTwoOpacity }}>
          <motion.img
            className="cinematic-food-photo food-two"
            src="https://images.pexels.com/photos/35981912/pexels-photo-35981912.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Nigiri de langostino sostenido con palitos"
            style={reduceMotion ? undefined : { scale: sceneTwoScale, x: sceneTwoX, y: sceneTwoY, rotateY: sceneTwoRotateY, rotateZ: sceneTwoRotateZ }}
            draggable="false"
          />
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">02 / REFERENCIA VISUAL</span>
            <h2>NIGIRI <em>EBI</em></h2>
            <p>Textura, contraste y movimiento.</p>
          </div>
          <span className="scene-index">02 <i /> 03</span>
        </motion.div>

        <motion.div className="cinematic-scene scene-three" style={reduceMotion ? undefined : { opacity: sceneThreeOpacity }}>
          <motion.img
            className="cinematic-food-photo food-three"
            src="https://images.pexels.com/photos/29408762/pexels-photo-29408762.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Roll de sushi sostenido con palitos"
            style={reduceMotion ? undefined : { scale: sceneThreeScale, x: sceneThreeX, y: sceneThreeY, rotateY: sceneThreeRotateY, rotateZ: sceneThreeRotateZ }}
            draggable="false"
          />
          <div className="cinematic-scene-copy">
            <span className="scene-kicker">03 / REFERENCIA VISUAL</span>
            <h2>SUSHI <em>ROLL</em></h2>
            <p>Una nueva perspectiva en cada bocado.</p>
          </div>
          <span className="scene-index">03 <i /> 03</span>
        </motion.div>

        <div className="cinematic-bottomline">
          <span>DESLIZA PARA DESCUBRIR</span>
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
