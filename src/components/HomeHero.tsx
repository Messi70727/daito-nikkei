"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function HomeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-hero" id="inicio">
      <div className="home-hero-glow home-hero-glow-one" />
      <div className="home-hero-glow home-hero-glow-two" />
      <div className="home-hero-grid" />

      <div className="home-hero-copy">
        <motion.div
          className="home-hero-eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span />
          EXPERIENCIA GASTRONÓMICA NIKKEI
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          THE ART
          <br />
          OF <em>NIKKEI.</em>
        </motion.h1>

        <motion.p
          className="home-hero-description"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
        >
          Tradición japonesa. Alma peruana.
          <br />
          Una experiencia que merece ser descubierta.
        </motion.p>

        <motion.div
          className="home-hero-actions"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52 }}
        >
          <a href="#experiencia-cinematografica" className="home-hero-primary">
            DESCUBRIR DAITO <ArrowUpRight size={17} />
          </a>
          <a href="#nosotros" className="home-hero-secondary">
            CONÓCENOS <ArrowDown size={15} />
          </a>
        </motion.div>
      </div>

      <div className="home-hero-art" aria-label="Composición gastronómica Daito Nikkei">
        <div className="home-hero-art-halo" />
        <motion.div
          className="home-hero-main-dish"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.78, x: 65, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1.25, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="/images/cinematic/salmon-platter.png"
            alt="Selección gastronómica de inspiración nikkei"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 58vw"
          />
        </motion.div>

        <motion.div
          className="home-hero-float home-hero-float-salmon"
          animate={reduceMotion ? undefined : { y: [0, -15, 0], rotate: [-5, 1, -5] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/images/cinematic/float-salmon.png" alt="" fill sizes="220px" />
        </motion.div>

        <motion.div
          className="home-hero-float home-hero-float-tuna"
          animate={reduceMotion ? undefined : { y: [0, 13, 0], rotate: [7, 1, 7] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <Image src="/images/cinematic/float-tuna.png" alt="" fill sizes="220px" />
        </motion.div>

        <motion.div
          className="home-hero-float home-hero-float-roll"
          animate={reduceMotion ? undefined : { y: [0, -11, 0], rotate: [8, 17, 8] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <Image src="/images/cinematic/float-roll.png" alt="" fill sizes="160px" />
        </motion.div>

        <div className="home-hero-art-label">
          <span>DAITO NIKKEI</span>
          <i />
          <span>JAPANESE INSPIRATION · PERUVIAN SOUL</span>
        </div>
      </div>

      <div className="home-hero-footer">
        <span>DAITO NIKKEI · CHINCHA</span>
        <span className="home-hero-footer-center">A NEW WAY TO EXPERIENCE NIKKEI</span>
        <span>01 — 04</span>
      </div>
    </section>
  );
}
