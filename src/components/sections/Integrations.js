'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Integrations.module.css';

const integrationIcons = {
  'Stripe': '💳',
  'PayPal': '🏦',
  'Mercado Pago': '💰',
  'MercadoLibre': '🛒',
  'AWS': '☁️',
  'Google Cloud': '🔵',
  'Vercel': '▲',
  'Heroku': '⬜',
  'PostgreSQL': '🐘',
  'MongoDB': '🍃',
  'Firebase': '🔥',
  'Redis': '🔴',
  'Twilio': '📱',
  'SendGrid': '✉️',
  'Firebase Cloud Messaging': '💬',
  'Discord API': '🎮',
  'Google Analytics': '📊',
  'Mixpanel': '📈',
  'Hotjar': '🎯',
  'SEMrush': '🔍',
  'GitHub': '🐙',
  'Docker': '🐳',
  'Jenkins': '🔧',
  'Sentry': '⚠️',
};

export default function Integrations() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const integrations = [
    {
      id: 1,
      category: 'Pagos',
      tools: ['Stripe', 'PayPal', 'Mercado Pago', 'MercadoLibre']
    },
    {
      id: 2,
      category: 'Cloud & Hosting',
      tools: ['AWS', 'Google Cloud', 'Vercel', 'Heroku']
    },
    {
      id: 3,
      category: 'Bases de Datos',
      tools: ['PostgreSQL', 'MongoDB', 'Firebase', 'Redis']
    },
    {
      id: 4,
      category: 'Comunicaciones',
      tools: ['Twilio', 'SendGrid', 'Firebase Cloud Messaging', 'Discord API']
    },
    {
      id: 5,
      category: 'Analytics & SEO',
      tools: ['Google Analytics', 'Mixpanel', 'Hotjar', 'SEMrush']
    },
    {
      id: 6,
      category: 'Herramientas Dev',
      tools: ['GitHub', 'Docker', 'Jenkins', 'Sentry']
    }
  ];

  const getIcon = (toolName) => {
    return integrationIcons[toolName] || '✨';
  };

  return (
    <section ref={ref} className={`${styles.integrations} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Integraciones & Partners</h2>
          <p>Trabajamos con las mejores herramientas y plataformas del mercado</p>
        </div>

        <div className={styles.categoriesGrid}>
          {integrations.map((category, catIdx) => (
            <div
              key={category.id}
              className={styles.categoryCard}
              style={{ animationDelay: `${catIdx * 0.1}s` }}
            >
              <h3>{category.category}</h3>
              <div className={styles.toolsGrid}>
                {category.tools.map((toolName, toolIdx) => (
                  <div
                    key={toolIdx}
                    className={styles.tool}
                    style={{ animationDelay: `${catIdx * 0.1 + toolIdx * 0.05}s` }}
                    title={toolName}
                  >
                    <div className={styles.toolIcon}>
                      {getIcon(toolName) || <span>{toolName}</span>}
                    </div>
                    <p>{toolName}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p>¿Necesitas integración con una herramienta específica?</p>
          <button className={styles.ctaBtn}>Consultanos →</button>
        </div>
      </div>
    </section>
  );
}