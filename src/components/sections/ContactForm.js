'use client';

import { useState } from 'react';
import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const { ref: formRef, isVisible } = useAnimateOnScroll({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulamos envío de formulario
      // En producción, cambiar por tu endpoint real
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    'Diseño Web',
    'Desarrollo Web',
    'Marketing Digital',
    'Branding',
    'Mantenimiento Web',
    'Otro',
  ];

  return (
    <section className={`${styles.contactForm} animatedSection ${isVisible ? 'visible' : ''}`} id="contacto" ref={formRef}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Hablemos de tu proyecto</h2>
          <p className={styles.subtitle}>
            Contáctanos y descubre cómo podemos llevar tu marca al siguiente nivel
          </p>
        </div>

        <div className={styles.content}>
          {/* Info Box */}
          <div className={styles.infoBox}>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📧</div>
              <div>
                <h4>Email</h4>
                <a href="mailto:contacto@alzadigital.com">contacto@alzadigital.com</a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📱</div>
              <div>
                <h4>WhatsApp</h4>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📍</div>
              <div>
                <h4>Ubicación</h4>
                <p>Tehuacán, Puebla — México</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>🕐</div>
              <div>
                <h4>Horario</h4>
                <p>Lun - Vie: 9:00 - 18:00</p>
                <p>Sab - Dom: Disponible</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Tu nombre *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Juan García"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Tu email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="company">Empresa</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Tu empresa"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="service">Servicio de interés *</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona un servicio</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Cuéntanos sobre tu proyecto *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Describe brevemente qué necesitas..."
                rows="5"
              />
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className={styles.successMessage}>
                ✓ ¡Mensaje enviado! Nos contactaremos pronto.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className={styles.errorMessage}>
                ✗ Error al enviar. Intenta de nuevo.
              </div>
            )}

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className={styles.spinner}></span>
                  Enviando...
                </>
              ) : (
                'Enviar consulta'
              )}
            </button>

            <p className={styles.disclaimer}>
              * Campos requeridos. Trataremos tus datos con total confidencialidad.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
