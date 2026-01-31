import Link from 'next/link';
import styles from './CtaBar.module.css';

interface CtaBarProps {
  title: string;
  text: string;
}

export default function CtaBar({ title, text }: CtaBarProps) {
  return (
    <section className={styles.cta}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href="/contact" className="btn-outline-white">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
