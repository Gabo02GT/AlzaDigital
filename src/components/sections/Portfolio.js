'use client';

import { useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  const [filter, setFilter] = useState('todos');
  const { ref: sectionRef, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  const projects = [
    {
      id: 1,
      title: 'E-commerce Moderno',
      category: 'ecommerce',
      description: 'Tienda online con carrito inteligente y pago seguro',
      image: '/images/portfolio/project-2.svg',
      tech: ['React', 'Node.js', 'Stripe'],
    },
    {
      id: 2,
      title: 'Sitio Corporativo',
      category: 'web',
      description: 'Portal empresarial con CMS integrado',
      image: '/images/portfolio/project-1.svg',
      tech: ['Next.js', 'PostgreSQL', 'Tailwind'],
    },
    {
      id: 3,
      title: 'App SaaS',
      category: 'web',
      description: 'Plataforma de gestión empresarial escalable',
      image: '/images/portfolio/project-3.svg',
      tech: ['React', 'Firebase', 'Material-UI'],
    },
    {
      id: 4,
      title: 'Identidad Visual',
      category: 'branding',
      description: 'Logo, manual de marca y línea gráfica completa',
      image: '/images/portfolio/project-1.svg',
      tech: ['Figma', 'Adobe XD', 'Branding'],
    },
    {
      id: 5,
      title: 'Campaña Digital',
      category: 'marketing',
      description: 'Estrategia SEO y SEM con resultados comprobados',
      image: '/images/portfolio/project-2.svg',
      tech: ['SEO', 'Google Ads', 'Analytics'],
    },
    {
      id: 6,
      title: 'Landing Page',
      category: 'web',
      description: 'Página de conversión con CTAs optimizados',
      image: '/images/portfolio/project-3.svg',
      tech: ['Next.js', 'Stripe', 'Nodemailer'],
    },
  ];

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'web', label: 'Desarrollo Web' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'branding', label: 'Branding' },
    { id: 'marketing', label: 'Marketing' },
  ];

  const filteredProjects = filter === 'todos' ? projects : projects.filter(p => p.category === filter);

  return (
    <section className={`${styles.portfolio} animatedSection ${isVisible ? 'visible' : ''}`} id="portafolio" ref={sectionRef}>
      <div className={styles.container}>
        {/* Header */}
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.title}>Nuestro Portafolio</h2>
          <p className={styles.subtitle}>
            Proyectos que demuestran nuestra calidad y capacidad de entregar resultados
          </p>
        </div>

        {/* Filter */}
        <div className={`${styles.filterContainer} ${isVisible ? styles.visible : ''}`}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.filterBtn} ${filter === cat.id ? styles.active : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`${styles.projectCard} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.imageWrapper}>
                <div className={styles.imagePlaceholder}>
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="M21 15l-5-5L5 21"/>
                  </svg>
                  <p>{project.title}</p>
                </div>

                <div className={styles.overlay}>
                  <button className={styles.viewBtn}>Ver proyecto</button>
                </div>
              </div>

              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>

                <div className={styles.tech}>
                  {project.tech.map((t, i) => (
                    <span key={i} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`${styles.ctaBox} ${isVisible ? styles.visible : ''}`}>
          <h3>¿Listo para tu próximo proyecto?</h3>
          <p>Déjanos ayudarte a crear algo extraordinario</p>
          <button className={styles.ctaBtn}>Contactar ahora</button>
        </div>
      </div>
    </section>
  );
}
