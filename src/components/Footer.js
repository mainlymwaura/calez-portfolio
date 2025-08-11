import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Caleb Mwaura • Built with Next.js</p>
    </footer>
  );
}
