'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './AnnouncementBar.module.css';

export default function AnnouncementBar() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.5 });

  return (
    <div ref={ref} className={`${styles.bar} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.content}>
        <span className={styles.icon}>🎉</span>
        <p>
          Promoción especial: 20% de descuento en tu primer proyecto -{' '}
          <a href="#contacto" className={styles.link}>
            Solicita tu cotización ahora
          </a>
        </p>
      </div>
    </div>
  );
}
