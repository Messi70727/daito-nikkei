
"use client";

import Image from "next/image";
import {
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
import HomeHero from "@/components/HomeHero";

const experiences = [
  {
    number: "01",
    category: "CULTURA · FUSIÓN",
    title: "Dos culturas, un encuentro.",
    description:
      "La inspiración japonesa y la creatividad peruana se encuentran en una misma experiencia.",
    image: "experience-culture",
  },
  {
    number: "02",
    category: "SENSIBILIDAD · DETALLE",
    title: "El arte está en los detalles.",
    description:
      "Texturas, contrastes y presentación: cada elemento invita a descubrir algo nuevo.",
    image: "experience-detail",
  },
  {
    number: "03",
    category: "MOMENTOS · CONEXIÓN",
    title: "Hecho para compartirse.",
    description:
      "Una mesa, buena compañía y el placer de disfrutar el momento sin prisa.",
    image: "experience-sharing",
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
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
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

  // Tres escenas con composiciones gastronómicas diferentes y piezas flotantes independientes.
  const sceneOneOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.29, 0.38],
    [0, 1, 1, 0]
  );

  // La bandeja principal conserva su presencia durante la transición; solo se desvanece al final de la escena.
  const sceneOneDishOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.36, 0.44],
    [0, 1, 1, 0]
  );

  const sceneTwoOpacity = useTransform(
    scrollYProgress,
    [0.34, 0.42, 0.68, 0.78],
    [0, 1, 1, 0]
  );

  const sceneThreeOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.76, 0.98, 1],
    [0, 1, 1, 1]
  );

  // Las composiciones completas quedan como fondo; las piezas sueltas llevan el movimiento principal.
  const firstMainScale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [0.68, 1.02, 1.18]
  );

  const firstMainX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [190, 0, -190]
  );

  const firstMainY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [120, 0, -80]
  );

  const firstMainRotate = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-13, 0, 12]
  );

  const firstMainRotateY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-24, 0, 22]
  );

  const firstMainRotateX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [17, 0, -13]
  );

  const secondMainScale = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [0.56, 1.06, 1.2]
  );

  const secondMainX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [-220, 0, 180]
  );

  const secondMainY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [130, 0, -100]
  );

  const secondMainRotate = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [15, 0, -12]
  );

  const secondSideScale = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [0.42, 0.72, 0.88]
  );

  const secondSideX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [300, 140, -100]
  );

  const secondSideY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.70],
    [-170, 110, 220]
  );

  const thirdMainScale = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.62, 1.08, 1.18]
  );

  const thirdMainX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [180, 0, -110]
  );

  const thirdMainY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [120, 0, -65]
  );

  const thirdMainRotate = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-12, 0, 8]
  );

  const thirdLeftScale = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.42, 0.7, 0.84]
  );

  const thirdLeftX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-280, -130, 20]
  );

  const thirdLeftY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-140, 70, 150]
  );

  const thirdRightScale = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.38, 0.66, 0.8]
  );

  const thirdRightX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [280, 120, -20]
  );

  const thirdRightY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-120, 90, 180]
  );

  const titleOneY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.38],
    [65, 0, -70]
  );

  const titleTwoY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [65, 0, -70]
  );

  const titleThreeY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [65, 0, -30]
  );

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const floatY = useTransform(scrollYProgress, [0, 0.5, 1], [100, -40, -130]);
  const floatX = useTransform(scrollYProgress, [0, 0.5, 1], [-90, 35, 110]);

  const salmonFloatX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [90, -35, -110]
  );

  const salmonFloatY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-100, 35, 130]
  );

  // Profundidad independiente: cada pieza ocupa un plano distinto y tiene su propia inclinación.
  const tunaDepth = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-150, 90, -210]
  );

  const tunaRotateX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [28, -8, 24]
  );

  const tunaRotateY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-32, 12, 26]
  );

  const salmonDepth = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [110, -130, 180]
  );

  const salmonRotateX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-22, 12, -28]
  );

  const salmonRotateY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [28, -16, 34]
  );

  const rollDepth = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-220, 130, -90]
  );

  const rollRotateX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [34, -18, 26]
  );

  const rollRotateY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36],
    [-20, 30, -34]
  );

  const sceneTwoFloatAX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [150, -20, -190]
  );

  const sceneTwoFloatAY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-100, 30, 140]
  );

  const sceneTwoFloatAR = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-24, 4, 22]
  );

  const sceneTwoFloatAS = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [0.65, 1, 0.72]
  );

  const sceneTwoFloatBX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-130, 20, 170]
  );

  const sceneTwoFloatBY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [100, -35, -130]
  );

  const sceneTwoFloatBR = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [20, -8, -28]
  );

  const sceneTwoFloatBS = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [0.7, 1.1, 0.7]
  );

  const sceneThreeFloatAX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [150, -20, -180]
  );

  const sceneThreeFloatAY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-100, 25, 120]
  );

  const sceneThreeFloatAR = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-22, 5, 24]
  );

  const sceneThreeFloatAS = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.7, 1.05, 0.78]
  );

  const sceneThreeFloatBX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-140, 25, 160]
  );

  const sceneThreeFloatBY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [95, -25, -120]
  );

  const sceneThreeFloatBR = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [25, -6, -30]
  );

  const sceneThreeFloatBS = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.65, 1.1, 0.75]
  );

  const sceneTwoFloatCX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-110, 25, 160]
  );

  const sceneTwoFloatCY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [120, -30, -150]
  );

  const sceneTwoFloatCR = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [28, -5, -24]
  );

  const sceneTwoFloatCS = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [0.55, 0.9, 0.68]
  );

  const sceneTwoFloatDX = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [120, -35, -170]
  );

  const sceneTwoFloatDY = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-120, 20, 135]
  );

  const sceneTwoFloatDR = useTransform(
    scrollYProgress,
    [0.28, 0.49, 0.72],
    [-18, 8, 30]
  );

  const sceneThreeFloatCX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-120, 15, 145]
  );

  const sceneThreeFloatCY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [115, -20, -115]
  );

  const sceneThreeFloatCR = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [24, -7, -26]
  );

  const sceneThreeFloatCS = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [0.58, 1, 0.72]
  );

  const sceneThreeFloatDX = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [135, -25, -150]
  );

  const sceneThreeFloatDY = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-105, 30, 125]
  );

  const sceneThreeFloatDR = useTransform(
    scrollYProgress,
    [0.62, 0.83, 1],
    [-25, 7, 28]
  );

  return (
    <section
      className="cinematic-section"
      id="experiencia-cinematografica"
      ref={sectionRef}
    >
      <div className="cinematic-sticky">
        <motion.div
          className="cinematic-bg scene-bg-one"
          style={reduceMotion ? undefined : { opacity: sceneOneOpacity }}
        />

        <motion.div
          className="cinematic-bg scene-bg-two"
          style={reduceMotion ? undefined : { opacity: sceneTwoOpacity }}
        />

        <motion.div
          className="cinematic-bg scene-bg-three"
          style={reduceMotion ? undefined : { opacity: sceneThreeOpacity }}
        />

        <div className="cinematic-grain" />

        <div className="cinematic-topline">
          <span>DAITO NIKKEI</span>
          <span>THE ART OF NIKKEI</span>
        </div>

        <motion.div
          className="cinematic-scene-title scene-title-one"
          style={
            reduceMotion
              ? undefined
              : { opacity: sceneOneOpacity, y: titleOneY }
          }
        >
          <span>01 — UNA EXPERIENCIA PARA LOS SENTIDOS</span>
          <h2>
            SALMÓN<span>.</span>
          </h2>
          <p>UNA COMPOSICIÓN PARA DESCUBRIR</p>
        </motion.div>

        <motion.div
          className="cinematic-scene-title scene-title-two"
          style={
            reduceMotion
              ? undefined
              : { opacity: sceneTwoOpacity, y: titleTwoY }
          }
        >
          <span>02 — SABORES QUE SE ENCUENTRAN</span>
          <h2>
            ROLLS<span>.</span>
          </h2>
          <p>TEXTURAS · CONTRASTES · MOVIMIENTO</p>
        </motion.div>

        <motion.div
          className="cinematic-scene-title scene-title-three"
          style={
            reduceMotion
              ? undefined
              : { opacity: sceneThreeOpacity, y: titleThreeY }
          }
        >
          <span>03 — EL UNIVERSO DAITO</span>
          <h2>
            NIKKEI<span>.</span>
          </h2>
          <p>EL ARTE DE COMPARTIR</p>
        </motion.div>

        <motion.div
          className="cinematic-dish dish-one-main"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneOneDishOpacity,
                  scale: firstMainScale,
                  x: firstMainX,
                  y: firstMainY,
                  z: 35,
                  rotate: firstMainRotate,
                  rotateX: firstMainRotateX,
                  rotateY: firstMainRotateY,
                }
          }
        >
          <Image
            src="/images/cinematic/salmon-platter.png"
            alt="Plato de sushi y sashimi"
            fill
            priority
            sizes="(max-width: 700px) 120vw, 90vw"
          />
        </motion.div>

        <motion.div
          className="cinematic-dish dish-two-main"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneTwoOpacity,
                  scale: secondMainScale,
                  x: secondMainX,
                  y: secondMainY,
                  rotate: secondMainRotate,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-two-1.png"
            alt="Composición de rolls, nigiri y sashimi de la segunda escena"
            fill
            sizes="(max-width: 700px) 125vw, 95vw"
          />
        </motion.div>

        <motion.div
          className="cinematic-dish dish-three-main"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneThreeOpacity,
                  scale: thirdMainScale,
                  x: thirdMainX,
                  y: thirdMainY,
                  rotate: thirdMainRotate,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-three-1.png"
            alt="Composición de varios platos de sushi de la tercera escena"
            fill
            sizes="(max-width: 700px) 120vw, 90vw"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater floater-tuna"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneOneOpacity,
                  x: floatX,
                  y: floatY,
                  z: tunaDepth,
                  rotate: -18,
                  rotateX: tunaRotateX,
                  rotateY: tunaRotateY,
                  scale: 0.92,
                }
          }
        >
          <Image
            src="/images/cinematic/float-tuna.png"
            alt=""
            fill
            sizes="220px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater floater-salmon"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneOneOpacity,
                  x: salmonFloatX,
                  y: salmonFloatY,
                  z: salmonDepth,
                  rotate: 16,
                  rotateX: salmonRotateX,
                  rotateY: salmonRotateY,
                  scale: 1.08,
                }
          }
        >
          <Image
            src="/images/cinematic/float-salmon.png"
            alt=""
            fill
            sizes="220px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater floater-roll"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneOneOpacity,
                  x: -floatX,
                  y: floatY,
                  z: rollDepth,
                  rotate: 38,
                  rotateX: rollRotateX,
                  rotateY: rollRotateY,
                  scale: 0.82,
                }
          }
        >
          <Image
            src="/images/cinematic/float-roll.png"
            alt=""
            fill
            sizes="150px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-two-floater scene-two-floater-a"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneTwoOpacity,
                  x: sceneTwoFloatAX,
                  y: sceneTwoFloatAY,
                  rotate: sceneTwoFloatAR,
                  scale: sceneTwoFloatAS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-two-2.png"
            alt=""
            fill
            sizes="180px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-two-floater scene-two-floater-b"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneTwoOpacity,
                  x: sceneTwoFloatBX,
                  y: sceneTwoFloatBY,
                  rotate: sceneTwoFloatBR,
                  scale: sceneTwoFloatBS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-two-3.png"
            alt=""
            fill
            sizes="180px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-two-floater scene-two-floater-c"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneTwoOpacity,
                  x: sceneTwoFloatCX,
                  y: sceneTwoFloatCY,
                  rotate: sceneTwoFloatCR,
                  scale: sceneTwoFloatCS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-two-4.png"
            alt=""
            fill
            sizes="150px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-two-floater scene-two-floater-d"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneTwoOpacity,
                  x: sceneTwoFloatDX,
                  y: sceneTwoFloatDY,
                  rotate: sceneTwoFloatDR,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-two-5.png"
            alt=""
            fill
            sizes="150px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-three-floater scene-three-floater-a"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneThreeOpacity,
                  x: sceneThreeFloatAX,
                  y: sceneThreeFloatAY,
                  rotate: sceneThreeFloatAR,
                  scale: sceneThreeFloatAS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-three-2.png"
            alt=""
            fill
            sizes="160px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-three-floater scene-three-floater-b"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneThreeOpacity,
                  x: sceneThreeFloatBX,
                  y: sceneThreeFloatBY,
                  rotate: sceneThreeFloatBR,
                  scale: sceneThreeFloatBS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-three-3.png"
            alt=""
            fill
            sizes="160px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-three-floater scene-three-floater-c"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneThreeOpacity,
                  x: sceneThreeFloatCX,
                  y: sceneThreeFloatCY,
                  rotate: sceneThreeFloatCR,
                  scale: sceneThreeFloatCS,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-three-4.png"
            alt=""
            fill
            sizes="140px"
          />
        </motion.div>

        <motion.div
          className="cinematic-floater scene-three-floater scene-three-floater-d"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: sceneThreeOpacity,
                  x: sceneThreeFloatDX,
                  y: sceneThreeFloatDY,
                  rotate: sceneThreeFloatDR,
                }
          }
        >
          <Image
            src="/images/cinematic/scene-three-5.png"
            alt=""
            fill
            sizes="150px"
          />
        </motion.div>

        <div className="cinematic-caption">
          <span>JAPANESE INSPIRATION</span>
          <i />
          <span>PERUVIAN SOUL</span>
        </div>

        <div className="cinematic-bottomline">
          <span>DESLIZA PARA EXPLORAR</span>
          <span>03 ESCENAS · VARIOS PLATOS</span>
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

      <HomeHero />

      <CinematicExperience />

      <section className="intro section-padding" id="nosotros">
        <div className="section-label">
          <span>01 / NUESTRA ESENCIA</span>
          <span className="label-line" />
          <span className="intro-label-note">IDENTIDAD DAITO</span>
        </div>

        <div className="intro-grid">
          <Reveal className="intro-heading">
            <p className="overline">EL ENCUENTRO DE DOS CULTURAS</p>
            <h2>
              DOS MUNDOS.
              <br />
              UNA MISMA <span>PASIÓN.</span>
            </h2>
            <div className="intro-index-mark" aria-hidden="true">
              01
            </div>
          </Reveal>

          <Reveal className="intro-copy" delay={0.15}>
            <Sparkles size={22} strokeWidth={1.3} />

            <p>
              La cocina Nikkei nace del encuentro entre la tradición japonesa
              y la creatividad peruana. En Daito, esa inspiración invita a
              descubrir nuevos matices, disfrutar cada detalle y compartir
              alrededor de la mesa.
            </p>

            <a href="#experiencia-cinematografica" className="inline-link">
              EXPLORAR LA EXPERIENCIA <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>

        <Reveal className="intro-photo-wrap" delay={0.1}>
          <div className="intro-photo">
            <div className="intro-photo-image" />
            <div className="intro-photo-shade" />

            <span className="intro-photo-index">
              DAITO NIKKEI <i /> IDENTIDAD / 01
            </span>

            <div className="intro-photo-caption">
              <span>JAPÓN × PERÚ</span>
              <span>UNA FUSIÓN QUE SE DESCUBRE EN CADA DETALLE.</span>
            </div>

            <span className="intro-photo-side">
              JAPANESE INSPIRATION · PERUVIAN SOUL
            </span>
          </div>

          <div className="intro-photo-footnote">
            <span>TRADICIÓN / CREATIVIDAD / ENCUENTRO</span>
            <span>CHINCHA · PERÚ</span>
          </div>
        </Reveal>
      </section>

      <section className="experience section-padding">
        <div className="section-label">
          <span>02 / EL UNIVERSO DAITO</span>
          <span className="label-line" />
        </div>

        <div className="experience-heading">
          <Reveal>
            <div>
              <p className="experience-kicker">
                MÁS QUE UNA PROPUESTA GASTRONÓMICA
              </p>

              <h2>
                EL UNIVERSO
                <br />
                <span>DAITO.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p>
              Una mirada a los elementos que inspiran nuestra experiencia:
              la unión de culturas, el cuidado por cada detalle y el placer de
              compartir.
            </p>
          </Reveal>
        </div>

        <div className="experience-grid">
          {experiences.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.12}>
              <article className={`experience-card ${item.image}`}>
                <div className="experience-card-image" aria-hidden="true" />
                <div className="experience-card-shade" />

                <div className="experience-card-top">
                  <span className="card-number">{item.number}</span>
                  <span className="card-category">{item.category}</span>
                </div>

                <div className="experience-card-content">
                  <span className="card-divider" />

                  <h3>
                    {item.title.split("\n").map((line, lineIndex) => (
                      <span key={lineIndex}>{line}</span>
                    ))}
                  </h3>

                  <p>{item.description}</p>
                </div>

                <ArrowUpRight className="card-arrow" size={21} />
              </article>
            </Reveal>
          ))}
        </div>

        <div className="experience-footnote">
          <span>JAPANESE INSPIRATION</span>
          <i />
          <span>PERUVIAN SOUL</span>
        </div>
      </section>

      <section className="menu-section section-padding" id="carta">
        <div className="menu-section-glow" aria-hidden="true" />

        <Reveal className="menu-content">
          <div className="menu-section-index">
            <span>03 / LA CARTA</span>
            <i />
            <span>DAITO NIKKEI</span>
          </div>

          <p className="overline">UNA EXPERIENCIA QUE SE DESCUBRE</p>

          <h2>
            EL ARTE DE
            <br />
            ELEGIR Y <span>COMPARTIR.</span>
          </h2>

          <p className="menu-description">
            Estamos preparando nuestra carta digital. Muy pronto podrás
            descubrir la propuesta gastronómica de Daito Nikkei y disfrutar
            cada detalle de esta experiencia.
          </p>

          <div className="menu-coming-row">
            <span className="coming-soon">
              <span className="coming-dot" /> CARTA DIGITAL · PRÓXIMAMENTE
            </span>
            <span className="menu-location">CHINCHA · PERÚ</span>
          </div>
        </Reveal>

        <div className="menu-visual" aria-hidden="true">
          <div className="menu-visual-ring menu-visual-ring-one" />
          <div className="menu-visual-ring menu-visual-ring-two" />

          <div className="menu-photo menu-photo-main">
            <Image
              src="/images/cinematic/scene-three-1.png"
              alt=""
              fill
              sizes="(max-width: 700px) 80vw, 45vw"
            />
          </div>

          <div className="menu-photo menu-photo-secondary">
            <Image
              src="/images/cinematic/scene-two-1.png"
              alt=""
              fill
              sizes="(max-width: 700px) 38vw, 19vw"
            />
          </div>

          <div className="menu-photo menu-photo-detail">
            <Image
              src="/images/cinematic/salmon-platter.png"
              alt=""
              fill
              sizes="(max-width: 700px) 30vw, 15vw"
            />
          </div>

          <div className="menu-visual-note">
            <span>JAPANESE INSPIRATION</span>
            <i />
            <span>PERUVIAN SOUL</span>
          </div>

          <span className="menu-visual-number">N° 01</span>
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
