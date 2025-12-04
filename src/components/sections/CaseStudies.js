'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './CaseStudies.module.css';

export default function CaseStudies() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const cases = [
    {
      id: 1,
      title: 'E-commerce de Moda - Incremento 300% en Ventas',
      client: 'FashionHub MX',
      challenge: 'Plataforma lenta, carrito abandonado del 70%',
      solution: 'Rediseño completo, optimización de performance, UX mejorada',
      results: [
        { metric: '300%', label: 'Aumento en ventas' },
        { metric: '45%', label: 'Reducción de bounce rate' },
        { metric: '2.1s', label: 'Velocidad de carga' }
      ],
      image: '🛍️',
      tags: ['React', 'Next.js', 'Stripe']
    },
    {
      id: 2,
      title: 'SaaS B2B - Integración de 50+ Clientes Empresariales',
      client: 'DataFlows Inc',
      challenge: 'Sistema legacy, sin API moderna, integraciones manuales',
      solution: 'Arquitectura cloud-native, API RESTful, webhooks automáticos',
      results: [
        { metric: '50+', label: 'Integraciones activas' },
        { metric: '99.9%', label: 'Uptime' },
        { metric: '$2M', label: 'ARR generado' }
      ],
      image: '📊',
      tags: ['Node.js', 'PostgreSQL', 'AWS']
    },
    {
      id: 3,
      title: 'App Móvil de Delivery - 100k+ Descargas',
      client: 'FoodExpress',
      challenge: 'Necesitaban App iOS y Android rápidamente',
      solution: 'Desarrollo con React Native, backend escalable',
      results: [
        { metric: '100k+', label: 'Descargas' },
        { metric: '4.8★', label: 'Rating en stores' },
        { metric: '50k', label: 'Usuarios activos diarios' }
      ],
      image: '📱',
      tags: ['React Native', 'Node.js', 'Firebase']
    }
  ];

  return (
    <section ref={ref} className={`${styles.caseStudies} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Casos de Éxito</h2>
          <p>Proyectos reales con resultados comprobados</p>
        </div>

        <div className={styles.grid}>
          {cases.map((caseItem) => (
            <div key={caseItem.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.emoji}>{caseItem.image}</div>
                <h3>{caseItem.title}</h3>
                <p className={styles.client}>{caseItem.client}</p>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.section}>
                  <h4>Desafío</h4>
                  <p>{caseItem.challenge}</p>
                </div>

                <div className={styles.section}>
                  <h4>Solución</h4>
                  <p>{caseItem.solution}</p>
                </div>

                <div className={styles.results}>
                  <h4>Resultados</h4>
                  <div className={styles.metricsGrid}>
                    {caseItem.results.map((result, idx) => (
                      <div key={idx} className={styles.metric}>
                        <span className={styles.value}>{result.metric}</span>
                        <span className={styles.label}>{result.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.tags}>
                  {caseItem.tags.map((tag, idx) => (
                    <span key={idx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}