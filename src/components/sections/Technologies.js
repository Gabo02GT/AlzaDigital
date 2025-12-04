'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Technologies.module.css';

export default function Technologies() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const techs = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Laravel', icon: '🔴' },
    { name: 'Tailwind', icon: '🎨' },
    { name: 'Figma', icon: '📐' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'AWS', icon: '☁️' },
  ];

  return (
    <section ref={ref} className={`${styles.technologies} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Tecnologías Modernas</h2>
          <p>Utilizamos las mejores herramientas para garantizar calidad, rendimiento y escalabilidad</p>
        </div>

        <div className={styles.grid}>
          {techs.map((tech, index) => (
            <div key={index} className={styles.tech} style={{ animationDelay: `${index * 0.08}s` }}>
              <div className={styles.icon}>{tech.icon}</div>
              <p>{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
