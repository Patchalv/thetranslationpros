import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img src="/images/logo-small.png" alt="Translation Pros" />
        </div>

        <div className={styles.column}>
          <h4>Translation Pros</h4>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className={styles.column}>
          <h4>Legal</h4>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
        </div>

        <div className={styles.badgeCol}>
          <a href="https://www.translatorsassociation.ie/" target="_blank" rel="noopener noreferrer">
            <img src="/images/itia-badge.png" alt="Irish Translators and Interpreters Association" />
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; Translation Pros</p>
        <p>Designed by <a href="https://www.patrickalvarez.com/" target="_blank" rel="noopener noreferrer">Patrick Alvarez</a></p>
      </div>
    </footer>
  );
}
