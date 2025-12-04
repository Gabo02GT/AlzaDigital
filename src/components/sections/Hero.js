'use client';

import { useEffect, useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Hero.module.css';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.3 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={ref} className={`${styles.hero} animatedSection ${isVisible ? 'visible' : ''}`}>
      {/* Fondo animado */}
      <div className={styles.background}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.blob3}></div>
      </div>

      <div className={styles.container}>
        {/* Contenido Principal */}
        <div className={styles.content}>
          <div className={styles.badge}>
            <span>🚀 Agencia Digital Premium</span>
          </div>

          <h1 className={styles.title}>
            Eleva tu presencia digital
            <span className={styles.gradient}> al siguiente nivel</span>
          </h1>

          <p className={styles.description}>
            Combinamos diseño elegante, tecnología sólida y estrategias inteligentes para transformar
            tu marca en una presencia digital profesional que impulsa resultados reales.
          </p>

          <div className={styles.cta}>
            <button className={styles.btnPrimary}>
              Cotiza tu proyecto
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className={styles.btnSecondary}>
              Ver portafolio
            </button>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <h3>50+</h3>
              <p>Proyectos entregados</p>
            </div>
            <div className={styles.stat}>
              <h3>98%</h3>
              <p>Clientes satisfechos</p>
            </div>
            <div className={styles.stat}>
              <h3>5+</h3>
              <p>Años de experiencia</p>
            </div>
          </div>
        </div>

        {/* Visual Hero (Espacio para imagen) */}
        <div className={styles.visual} style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <div className={styles.imagePlaceholder}>
            <img src="/images/hero/mockup.svg" alt="Mockup de sitio web" className={styles.heroImage} />
          </div>

          {/* Cards flotantes */}
          <div className={styles.floatingCard1}>
            <div className={styles.cardIcon}>✨</div>
            <p>Diseño moderno</p>
          </div>
          <div className={styles.floatingCard2}>
            <div className={styles.cardIcon}>⚡</div>
            <p>Ultra rápido</p>
          </div>
          <div className={styles.floatingCard3}>
            <div className={styles.cardIcon}>🎯</div>
            <p>Resultados medibles</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
        <p>Desplázate para explorar</p>
      </div>
    </section>
  );
}
