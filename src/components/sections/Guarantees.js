'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Guarantees.module.css';

export default function Guarantees() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const guarantees = [
    {
      icon: '✅',
      title: 'Satisfacción 100%',
      description: 'Si no estás satisfecho, hacemos ajustes hasta que lo estés. Sin excepciones.',
    },
    {
      icon: '🔄',
      title: 'Revisiones Ilimitadas',
      description: 'Incluidas 3 rondas de revisiones. Más allá de eso, coordinamos sin problemas.',
    },
    {
      icon: '🛡️',
      title: 'Soporte Premium',
      description: 'Soporte de 30 días post-lanzamiento gratis. Después, planes muy accesibles.',
    },
    {
      icon: '⏰',
      title: 'Entregas a Tiempo',
      description: 'Cumplimos nuestros compromisos. Si hay retrasos, te lo comunicamos con anticipación.',
    },
  ];

  return (
    <section ref={ref} className={`${styles.guarantees} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Nuestras Garantías</h2>
          <p>Te protegemos en cada paso del camino</p>
        </div>

        <div className={styles.grid}>
          {guarantees.map((guarantee, index) => (
            <div key={index} className={styles.card} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={styles.icon}>{guarantee.icon}</div>
              <h3>{guarantee.title}</h3>
              <p>{guarantee.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
