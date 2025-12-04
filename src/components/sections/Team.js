'use client';

import { useAnimateOnScroll } from '@/hooks/useAnimateOnScroll';
import styles from './Team.module.css';

export default function Team() {
  const { ref, isVisible } = useAnimateOnScroll({ threshold: 0.2 });

  const team = [
    {
      id: 1,
      name: 'Gabriel García Torres',
      role: 'Fundador & Desarrollador Full Stack',
      bio: 'Apasionado por crear soluciones digitales innovadoras y de alto impacto',
      skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS'],
      icon: '👨‍💼'
    },
    {
      id: 2,
      name: 'Por definir',
      role: 'Lead Designer & UI/UX',
      bio: 'Especialista en crear experiencias visuales impactantes y funcionales',
      skills: ['Figma', 'UX Research', 'Branding', 'UI Design'],
      icon: '🎨'
    },
    {
      id: 3,
      name: 'Por definir',
      role: 'Lead Backend & DevOps',
      bio: 'Experto en arquitecturas escalables y optimización de performance',
      skills: ['Node.js', 'PostgreSQL', 'Docker', 'Microservicios'],
      icon: '⚙️'
    }
  ];

  return (
    <section ref={ref} className={`${styles.team} animatedSection ${isVisible ? 'visible' : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Nuestro Equipo</h2>
          <p>Profesionales apasionados por crear soluciones digitales de clase mundial</p>
        </div>

        <div className={styles.grid}>
          {team.map((member, idx) => (
            <div
              key={member.id}
              className={styles.memberCard}
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className={styles.imageContainer}>
                <div className={styles.avatar}>{member.icon}</div>
              </div>

              <div className={styles.content}>
                <h3>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
                <p className={styles.bio}>{member.bio}</p>

                <div className={styles.skills}>
                  {member.skills.map((skill, idx) => (
                    <span key={idx} className={styles.skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.joinUs}>
          <div className={styles.joinContent}>
            <h3>¿Quieres trabajar con nosotros?</h3>
            <p>Estamos buscando talento apasionado por la tecnología y la innovación. Si crees que puedes aportar valor a nuestro equipo, nos encantaría conocerte.</p>
            <button className={styles.joinBtn}>Envía tu CV</button>
          </div>
        </div>
      </div>
    </section>
  );
}