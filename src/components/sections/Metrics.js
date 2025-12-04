'use client';

import { useState, useEffect, useRef } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Metrics.module.css';

export default function Metrics() {
  const [counts, setCounts] = useState({ projects: 0, years: 0, clients: 0, response: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const { ref: metricsRef, isVisible } = useAnimateOnScroll({ threshold: 0.3 });

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
      animateNumbers();
    }
  }, [isVisible, hasAnimated]);

  const animateNumbers = () => {
    const targets = { projects: 50, years: 3, clients: 35, response: 7 };
    const duration = 2000;
    const start = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - start) / duration, 1);

      setCounts({
        projects: Math.floor(targets.projects * progress),
        years: Math.floor(targets.years * progress),
        clients: Math.floor(targets.clients * progress),
        response: Math.floor(targets.response * progress),
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    animate();
  };

  const metrics = [
    { value: `${counts.projects}+`, label: 'Proyectos Completados', icon: '🎯' },
    { value: `${counts.years}+`, label: 'Años de Experiencia', icon: '⏱️' },
    { value: `${counts.clients}+`, label: 'Clientes Satisfechos', icon: '👥' },
    { value: `${counts.response} hrs`, label: 'Tiempo de Respuesta Promedio', icon: '⚡' },
  ];

  return (
    <section ref={metricsRef} className={`${styles.metrics} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Nuestro Impacto</h2>
          <p>Números que hablan de nuestro compromiso con la excelencia</p>
        </div>

        <div className={styles.grid}>
          {metrics.map((metric, index) => (
            <div key={index} className={styles.card} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={styles.icon}>{metric.icon}</div>
              <h3 className={styles.value}>{metric.value}</h3>
              <p className={styles.label}>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
