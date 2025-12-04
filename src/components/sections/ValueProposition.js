'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './ValueProposition.module.css';

export default function ValueProposition() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const values = [
    { icon: '✨', title: 'Diseño Minimalista', description: 'Interfaces limpias, intuitivas y hermosas que tus usuarios amarán' },
    { icon: '⚡', title: 'Entregas Rápidas', description: 'Cumplimos deadlines sin sacrificar la calidad del trabajo' },
    { icon: '📈', title: 'Soluciones Escalables', description: 'Tu proyecto crece con tu negocio, sin limitaciones técnicas' },
    { icon: '💬', title: 'Comunicación Transparente', description: 'Actualizaciones constantes y acceso directo durante todo el proceso' },
    { icon: '🏆', title: 'Experiencia Profesional', description: 'Más de 3 años manejando proyectos digitales complejos' },
    { icon: '🔒', title: 'Soporte Continuo', description: 'No desaparecemos después del lanzamiento, estamos para ti' },
  ];

  return (
    <section ref={ref} className={`${styles.valueProposition} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Por Qué Elegirnos</h2>
          <p>Combinamos creatividad, tecnología y estrategia para resultados excepcionales</p>
        </div>

        <div className={styles.grid}>
          {values.map((value, index) => (
            <div key={index} className={styles.card} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={styles.icon}>{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
