import Link from 'next/link';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <div className={styles.brand}>
        <Link href="/"><a>CALEZ</a></Link>
      </div>
      <nav className={styles.links}>
        <Link href="/about"><a>About</a></Link>
        <Link href="/projects"><a>Projects</a></Link>
        <Link href="/contact"><a>Contact</a></Link>
      </nav>
    </header>
  );
}
