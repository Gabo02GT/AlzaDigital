'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './CTA.module.css';

export default function CTA() {
  const { ref: sectionRef, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  return (
    <section className={`${styles.cta} animatedSection ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      {/* Background Effects */}
      <div className={styles.background}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            ¿Listo para elevar tu marca al siguiente nivel?
          </h2>

          <p className={styles.description}>
            Contáctanos hoy y descubre cómo podemos transformar tu visión en realidad.
            Nuestro equipo está listo para ayudarte.
          </p>

          <div className={styles.buttons}>
            <button className={styles.btnPrimary}>
              Cotiza ahora
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>

            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className={styles.btnWhatsapp}>
              💬 Enviar WhatsApp
            </a>
          </div>

          {/* Trust Badges */}
          <div className={styles.badges}>
            <div className={styles.badge}>
              <span>✓</span>
              Respuesta en 24h
            </div>
            <div className={styles.badge}>
              <span>✓</span>
              Consulta gratuita
            </div>
            <div className={styles.badge}>
              <span>✓</span>
              Sin compromiso
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className={styles.floatingElement1}>💼</div>
      <div className={styles.floatingElement2}>🚀</div>
      <div className={styles.floatingElement3}>✨</div>
    </section>
  );
}
