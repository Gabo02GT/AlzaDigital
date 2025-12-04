'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Process.module.css';

export default function Process() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const steps = [
    {
      number: '01',
      title: 'Briefing & Análisis',
      description: 'Entendemos tu negocio, objetivos y necesidades específicas en una sesión inicial.',
      icon: '📋',
    },
    {
      number: '02',
      title: 'Diseño & Propuesta',
      description: 'Creamos mockups y prototipos que visualizan tu solución digital antes del desarrollo.',
      icon: '🎨',
    },
    {
      number: '03',
      title: 'Desarrollo & Integración',
      description: 'Construimos tu proyecto con tecnología de punta, escalable y optimizada.',
      icon: '⚙️',
    },
    {
      number: '04',
      title: 'Entrega & Soporte',
      description: 'Lanzamos tu proyecto y continuamos con soporte técnico y optimizaciones.',
      icon: '🚀',
    },
  ];

  return (
    <section ref={ref} className={`${styles.process} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Nuestro Proceso</h2>
          <p>Metodología clara y transparente en cada etapa del proyecto</p>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className={styles.connector}>
                {index < steps.length - 1 && <div className={styles.line}></div>}
              </div>
              <div className={styles.content}>
                <div className={styles.number}>{step.number}</div>
                <div className={styles.icon}>{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
