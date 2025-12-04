'use client';

import { useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const faqs = [
    {
      question: '¿Cuánto tiempo tarda un proyecto?',
      answer: 'El tiempo varía según la complejidad. Proyectos simples toman 2-3 semanas, mientras que soluciones complejas pueden tomar 6-8 semanas. Te damos un cronograma detallado en el briefing.',
    },
    {
      question: '¿Cuál es el precio de un proyecto?',
      answer: 'No tenemos precios fijos. Cada proyecto es único. Después de analizar tus necesidades, ofrecemos un presupuesto transparente y detallado. Puedes solicitar tu cotización gratis.',
    },
    {
      question: '¿Incluye revisiones?',
      answer: 'Sí, incluimos 3 rondas de revisiones por defecto. Si necesitas más, lo coordinamos sin problemas y con costo adicional mínimo.',
    },
    {
      question: '¿Ofrecen soporte después de la entrega?',
      answer: 'Por supuesto. Incluimos 30 días de soporte post-lanzamiento gratis. Después, ofrecemos planes de soporte mensual muy accesibles.',
    },
    {
      question: '¿Con qué métodos de pago trabajan?',
      answer: 'Aceptamos transferencia bancaria, tarjeta de crédito y Stripe. También podemos hacer arreglos de pago en 2 cuotas según el proyecto.',
    },
    {
      question: '¿Me entregan los archivos de diseño?',
      answer: 'Sí, entregamos todos los archivos (Figma, código, activos, documentación). Es tu proyecto, tienes derecho a la propiedad intelectual completa.',
    },
    {
      question: '¿Hostean el sitio o necesito contratarlo?',
      answer: 'Por defecto, tú contratas el hosting. Sin embargo, podemos ayudarte a configurarlo o manejarlo por ti con un costo adicional.',
    },
  ];

  return (
    <section ref={ref} className={`${styles.faq} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Preguntas Frecuentes</h2>
          <p>Resolvemos tus dudas más comunes aquí</p>
        </div>

        <div className={styles.accordion}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.item} style={{ animationDelay: `${index * 0.05}s` }}>
              <button
                className={`${styles.question} ${activeIndex === index ? styles.active : ''}`}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span className={styles.icon}>+</span>
              </button>
              <div className={`${styles.answer} ${activeIndex === index ? styles.show : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
