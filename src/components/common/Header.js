'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Inicio', href: '#' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Sobre Nosotros', href: '#about' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/">
            <div className={styles.logoContent}>
              <img src="/alzadigital.svg" alt="AlzaDigital" className={styles.logoIcon} />
              <span className={styles.logoText}>ALZADIGITAL</span>
            </div>
          </Link>
        </div>

        {/* Menu Hamburguesa (Mobile) */}
        <button
          className={`${styles.hamburger} ${isOpen ? styles.active : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menú Principal */}
        <nav className={`${styles.nav} ${isOpen ? styles.navOpen : ''}`}>
          <ul className={styles.menuList}>
            {menuItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botón CTA */}
        <div className={styles.cta}>
          <button className={styles.btnPrimary}>Cotiza tu proyecto</button>
        </div>
      </div>
    </header>
  );
}
