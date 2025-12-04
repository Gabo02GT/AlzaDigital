'use client';

import { useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Services.module.css';

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const { ref: sectionRef, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const services = [
    {
      icon: '🎨',
      title: 'Diseño Web',
      description: 'Interfaces limpias, profesionales y centradas en la experiencia del usuario.',
      features: ['Prototipos de alta fidelidad', 'Wireframes', 'Diseño responsive', 'Paleta de colores'],
    },
    {
      icon: '⚙️',
      title: 'Desarrollo Web',
      description: 'Sitios rápidos, seguros y con tecnologías modernas que escalan.',
      features: ['React & Next.js', 'Optimización SEO', 'Performance', 'Integraciones API'],
    },
    {
      icon: '📈',
      title: 'Marketing Digital',
      description: 'Estrategias que posicionan tu marca y generan crecimiento real.',
      features: ['SEO profesional', 'SEM campaigns', 'Social Media', 'Email Marketing'],
    },
    {
      icon: '✨',
      title: 'Branding',
      description: 'Construimos identidades visuales sólidas y memorables.',
      features: ['Logo design', 'Manual de marca', 'Línea gráfica', 'Rediseño de imagen'],
    },
    {
      icon: '🔧',
      title: 'Mantenimiento Web',
      description: 'Mantén tu sitio optimizado, seguro y siempre actualizado.',
      features: ['Soporte técnico', 'Actualizaciones', 'Monitoreo', 'Optimización continua'],
    },
  ];

  return (
    <section className={`${styles.services} animatedSection ${isVisible ? 'visible' : ''}`} id="servicios" ref={sectionRef}>
      <div className={styles.container}>
        {/* Header */}
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.title}>Nuestros Servicios</h2>
          <p className={styles.subtitle}>
            Soluciones digitales completas diseñadas para impulsar tu marca al siguiente nivel
          </p>
        </div>

        {/* Grid de Servicios */}
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div
              key={index}
              className={`${styles.card} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setActiveService(index)}
            >
              <div className={styles.cardHeader}>
                <div className={styles.icon}>{service.icon}</div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
              </div>

              <p className={styles.cardDescription}>{service.description}</p>

              <div className={styles.features}>
                {service.features.map((feature, i) => (
                  <div key={i} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className={styles.arrow}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Estadística */}
        <div className={`${styles.statsBox} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.stat}>
            <h4>Más de 5 años</h4>
            <p>Especializando en soluciones digitales</p>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <h4>50+ Proyectos</h4>
            <p>Completados con éxito</p>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <h4>98% Satisfacción</h4>
            <p>De nuestros clientes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
