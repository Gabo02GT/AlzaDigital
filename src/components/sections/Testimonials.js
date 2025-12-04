'use client';

import { useEffect, useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { ref: sectionRef, isVisible } = useAnimateOnScroll({ threshold: 0.1 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      id: 1,
      name: 'Juan García',
      company: 'Tech Solutions Inc.',
      role: 'CEO & Fundador',
      content: 'AlzaDigital transformó completamente nuestra presencia digital. El equipo es profesional, atento y entrega resultados excepcionales.',
      rating: 5,
      avatar: '/images/testimonials/avatar-1.svg',
    },
    {
      id: 2,
      name: 'María López',
      company: 'EcoShop',
      role: 'Gerente de Marketing',
      content: 'Nuestras ventas aumentaron 300% después de trabajar con ellos. La estrategia fue perfecta y el diseño es impresionante.',
      rating: 5,
      avatar: '/images/testimonials/avatar-2.svg',
    },
    {
      id: 3,
      name: 'Carlos Rodríguez',
      company: 'Consultoría Digital',
      role: 'Socio',
      content: 'El mejor servicio que hemos contratado. Profesionales, creativos y siempre dispuestos a mejorar. Altamente recomendados.',
      rating: 5,
      avatar: '/images/testimonials/avatar-1.svg',
    },
    {
      id: 4,
      name: 'Ana Martínez',
      company: 'Boutique Fashion',
      role: 'Propietaria',
      content: 'Increíble experiencia. Desde el diseño hasta el desarrollo, todo fue perfecto. Mi tienda online ahora es mi orgullo.',
      rating: 5,
      avatar: '/images/testimonials/avatar-3.svg',
    },
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className={`${styles.testimonials} animatedSection ${isVisible ? 'visible' : ''}`} id="testimonios" ref={sectionRef}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Lo que dicen nuestros clientes</h2>
          <p className={styles.subtitle}>
            Descubre por qué confían en nosotros las mejores marcas y empresas
          </p>
        </div>

        {/* Carousel */}
        <div className={styles.carousel}>
          {/* Slides */}
          <div className={styles.slidesContainer}>
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
              >
                <div className={styles.slideContent}>
                  {/* Stars */}
                  <div className={styles.stars}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className={styles.quote}>{testimonial.content}</p>

                  {/* Author */}
                  <div className={styles.author}>
                    <div className={styles.avatar}>
                      <img src={testimonial.avatar} alt={testimonial.name} />
                    </div>
                    <div>
                      <h4 className={styles.name}>{testimonial.name}</h4>
                      <p className={styles.role}>{testimonial.role}</p>
                      <p className={styles.company}>{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className={styles.navigation}>
            <button className={styles.navBtn} onClick={prevSlide}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            <div className={styles.dots}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>

            <button className={styles.navBtn} onClick={nextSlide}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className={`${styles.statsGrid} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.statItem}>
            <h3>50+</h3>
            <p>Clientes satisfechos</p>
          </div>
          <div className={styles.statItem}>
            <h3>98%</h3>
            <p>Tasa de satisfacción</p>
          </div>
          <div className={styles.statItem}>
            <h3>200+</h3>
            <p>Proyectos exitosos</p>
          </div>
          <div className={styles.statItem}>
            <h3>5★</h3>
            <p>Calificación promedio</p>
          </div>
        </div>
      </div>
    </section>
  );
}
