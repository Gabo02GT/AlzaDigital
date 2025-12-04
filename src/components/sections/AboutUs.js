'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './AboutUs.module.css';

export default function AboutUs() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const values = [
    { icon: '⭐', title: 'Calidad Premium', description: 'Cada detalle es importante' },
    { icon: '✨', title: 'Minimalismo', description: 'Diseño limpio y funcional' },
    { icon: '🚀', title: 'Innovación', description: 'Tecnología moderna siempre' },
    { icon: '🤝', title: 'Transparencia', description: 'Comunicación clara y honesta' },
    { icon: '💎', title: 'Compromiso', description: 'Tu éxito es nuestro éxito' },
  ];

  return (
    <section ref={ref} className={`${styles.aboutUs} animatedSection ${isVisible ? 'visible' : ''}`} id="sobre-nosotros">
      {/* Fondo animado */}
      <div className={styles.background}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
      </div>

      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Sobre AlzaDigital</h2>
          <p className={styles.subtitle}>Transformamos ideas en experiencias digitales que generan impacto</p>
        </div>

        {/* About Content */}
        <div className={styles.content}>
          <div className={styles.description}>
            <h3>¿Quiénes Somos?</h3>
            <p>
              AlzaDigital es una agencia enfocada en crear soluciones digitales modernas, elegantes y altamente funcionales. 
              Combinamos diseño minimalista, tecnología de alto rendimiento y una visión centrada en resultados para ayudar 
              a marcas y emprendedores a destacar en el mundo digital.
            </p>
            <p>
              Creemos en el desarrollo limpio, la comunicación clara y los proyectos que impulsan crecimiento real, 
              no solo apariencia.
            </p>
          </div>

          <div className={styles.mission}>
            <div className={styles.card}>
              <h3>🎯 Nuestra Misión</h3>
              <p>Empoderar a negocios y emprendedores con herramientas digitales diseñadas para crecer, destacar y convertir.</p>
            </div>
            <div className={styles.card}>
              <h3>🌟 Nuestra Visión</h3>
              <p>Ser una agencia reconocida por su calidad, transparencia y capacidad de transformar ideas en experiencias digitales que generen impacto.</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className={styles.valuesSection}>
          <h3 className={styles.valuesTitle}>Nuestros Valores</h3>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div
                key={index}
                className={styles.valueCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.valueIcon}>{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CEO Profile */}
        <div className={styles.ceoSection}>
          <div className={styles.ceoContent}>
            <div className={styles.ceoImage}>
              <div className={styles.avatar}>GG</div>
            </div>
            <div className={styles.ceoInfo}>
              <h3>Gabriel García Torres</h3>
              <p className={styles.role}>CEO & Lead Developer</p>
              <p className={styles.description}>
                Soy desarrollador web con enfoque en frontend moderno y experiencia creando interfaces elegantes, rápidas 
                y optimizadas para el usuario final. Manejo tecnologías como React, Next.js, Tailwind y Figma, siempre con 
                la visión de entregar productos sólidos, escalables y visualmente atractivos.
              </p>
              <p className={styles.description}>
                A lo largo de mi experiencia he trabajado en proyectos web, branding, interfaces de usuario y optimización 
                de presencia digital, combinando diseño y desarrollo para lograr resultados completos.
              </p>
              <p className={styles.philosophy}>
                "Mi objetivo es elevar tu marca y convertir tus ideas en experiencias digitales que realmente importen."
              </p>
              <div className={styles.skills}>
                <span>React</span>
                <span>Next.js</span>
                <span>JavaScript</span>
                <span>Tailwind</span>
                <span>Figma</span>
                <span>UI/UX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
