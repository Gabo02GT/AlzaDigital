'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Pricing.module.css';

export default function Pricing() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const plans = [
    {
      id: 1,
      name: 'Startup',
      price: 8000,
      period: 'mes',
      description: 'Para proyectos pequeños y MVPs',
      features: [
        '✓ Sitio web responsivo',
        '✓ Hasta 5 páginas',
        '✓ Optimización SEO básica',
        '✓ 1 mes de soporte',
        '✓ Hosting incluido (3 meses)',
        '✗ Integraciones avanzadas',
        '✗ Soporte prioritario'
      ],
      highlighted: false
    },
    {
      id: 2,
      name: 'Profesional',
      price: 18000,
      period: 'mes',
      description: 'Para empresas en crecimiento',
      features: [
        '✓ E-commerce o portal web completo',
        '✓ Hasta 20 páginas',
        '✓ Optimización SEO avanzada',
        '✓ 3 meses de soporte',
        '✓ Hosting incluido (1 año)',
        '✓ 2 integraciones de pago',
        '✓ Soporte prioritario',
        '✓ Análisis mensual'
      ],
      highlighted: true
    },
    {
      id: 3,
      name: 'Enterprise',
      price: 40000,
      period: 'mes+',
      description: 'Para grandes proyectos y SaaS',
      features: [
        '✓ Aplicación web/móvil personalizada',
        '✓ Arquitectura escalable',
        '✓ API custom RESTful/GraphQL',
        '✓ Soporte 24/7 ilimitado',
        '✓ Hosting incluido (2 años)',
        '✓ Integraciones ilimitadas',
        '✓ Team dedicado de desarrollo',
        '✓ Analytics y reportes avanzados'
      ],
      highlighted: false
    }
  ];

  return (
    <section ref={ref} className={`${styles.pricing} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Planes y Precios</h2>
          <p>Soluciones flexibles para cualquier tamaño de negocio</p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, idx) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {plan.highlighted && <div className={styles.badge}>Más Popular</div>}
              
              <div className={styles.cardHeader}>
                <h3>{plan.name}</h3>
                <p className={styles.description}>{plan.description}</p>
              </div>

              <div className={styles.priceSection}>
                <div className={styles.price}>
                  <span className={styles.currency}>$</span>
                  <span className={styles.amount}>{plan.price.toLocaleString('es-MX')}</span>
                </div>
                <p className={styles.period}>por {plan.period}</p>
              </div>

              <button className={styles.ctaButton}>
                Solicitar Cotización
              </button>

              <div className={styles.features}>
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className={styles.feature}>
                    <span className={feature.includes('✓') ? styles.included : styles.notIncluded}>
                      {feature.includes('✓') ? '✓' : '✗'}
                    </span>
                    <span>{feature.replace('✓', '').replace('✗', '').trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <p>¿Necesitas un plan personalizado? <span>Contáctanos para una consulta gratuita</span></p>
        </div>
      </div>
    </section>
  );
}