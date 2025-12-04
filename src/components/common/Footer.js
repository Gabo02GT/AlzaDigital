'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    enlaces: [
      { label: 'Inicio', href: '#' },
      { label: 'Servicios', href: '#servicios' },
      { label: 'Portafolio', href: '#portafolio' },
      { label: 'Sobre Nosotros', href: '#about' },
      { label: 'Contacto', href: '#contacto' },
    ],
    servicios: [
      { label: 'Diseño Web', href: '#' },
      { label: 'Desarrollo Web', href: '#' },
      { label: 'Marketing Digital', href: '#' },
      { label: 'Branding', href: '#' },
      { label: 'Mantenimiento', href: '#' },
    ],
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.container}>
          {/* Sección 1: Información Principal */}
          <div className={styles.section}>
            <div className={styles.logoFooter}>
              <img src="/alzadigital.svg" alt="AlzaDigital" className={styles.logoIcon} />
              <h3 className={styles.logoText}>ALZADIGITAL</h3>
            </div>
            <p className={styles.tagline}>
              Diseño, tecnología y estrategias que elevan tu presencia digital.
            </p>
          </div>

          {/* Sección 2: Enlaces */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Enlaces</h4>
            <ul className={styles.linkList}>
              {footerLinks.enlaces.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sección 3: Servicios */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Servicios</h4>
            <ul className={styles.linkList}>
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sección 4: Contacto */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Contacto</h4>
            <div className={styles.contactInfo}>
              <p>
                <a href="mailto:contacto@alzadigital.com" className={styles.contactLink}>
                  contacto@alzadigital.com
                </a>
              </p>
              <p className={styles.location}>
                📍 Tehuacán, Puebla — México
              </p>
              <a href="https://wa.me/1234567890" className={styles.whatsappBtn} target="_blank" rel="noopener noreferrer">
                <span>💬</span> WhatsApp
              </a>
            </div>
          </div>

          {/* Sección 5: Redes Sociales */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Síguenos</h4>
            <div className={styles.socialIcons}>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 12.782h-3.482v6.326h-3.64v-6.326H8.94v-3.11h3.832V7.5c0-3.186 1.539-4.932 4.806-4.932 1.367 0 2.545.101 2.886.147v3.344h-1.98c-1.554 0-1.856.738-1.856 1.819v2.385h3.711l-.483 3.11z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.752h3.554v1.381c.43-.664 1.202-1.61 2.923-1.61 2.136 0 3.74 1.395 3.74 4.393v5.588zM5.337 8.855c-1.144 0-1.915-.761-1.915-1.712 0-.951.77-1.71 1.954-1.71 1.184 0 1.915.759 1.915 1.71 0 .951-.771 1.712-1.954 1.712zm1.581 11.597H3.635V9.557h3.282v10.895zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 002.856-3.51 10.019 10.019 0 01-2.856 2.88c.018.305.018.61 0 .914A14.034 14.034 0 012.064 15.07 14.034 14.034 0 1.02 4.72a10.36 10.36 0 002.812-.824c-.005.017-.005.034-.005.052a10.36 10.36 0 01-8.457 10.149 10.375 10.375 0 01-3.154-.46 14.3 14.3 0 007.756 2.27c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.copyright}>
        <p>© {currentYear} AlzaDigital – Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
