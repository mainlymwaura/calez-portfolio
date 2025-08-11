import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card} id={project.id}>
      <Image src={project.img} alt={project.title} width={600} height={330} className={styles.img} />
      <div className={styles.body}>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className={styles.tech}>
          {project.tech.map(t => <span key={t} className={styles.tag}>{t}</span>)}
        </div>
      </div>
    </article>
  );
}
