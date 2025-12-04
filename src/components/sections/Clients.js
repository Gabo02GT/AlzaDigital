'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Clients.module.css';

export default function Clients() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const clients = [
    { id: 1, name: 'TechStart Co.', logo: '🚀', industry: 'Software' },
    { id: 2, name: 'EcoSolutions', logo: '🌱', industry: 'Sustentabilidad' },
    { id: 3, name: 'FinanceHub', logo: '💰', industry: 'Finanzas' },
    { id: 4, name: 'DesignStudio', logo: '🎨', industry: 'Diseño' },
    { id: 5, name: 'HealthCare+', logo: '⚕️', industry: 'Salud' },
    { id: 6, name: 'RetailMax', logo: '🛍️', industry: 'E-commerce' },
  ];

  // Duplicar clientes para crear efecto de pasarela infinita
  const doubledClients = [...clients, ...clients];

  return (
    <section ref={ref} className={`${styles.clients} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Empresas que confían en nosotros</h2>
          <p>Hemos trabajado con las mejores marcas y empresas líderes en la región</p>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack}>
            {doubledClients.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className={styles.clientCard}
              >
                <div className={styles.logoContainer}>
                  <div className={styles.logo}>{client.logo}</div>
                </div>
                <h3 className={styles.name}>{client.name}</h3>
                <p className={styles.industry}>{client.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
