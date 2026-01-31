import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact Us - Translation Pros',
  description: 'Contact Translation Pros for a free quote. Email, phone or visit us in Carrick-on-Suir, Co. Tipperary, Ireland.',
};

export default function Contact() {
  return (
    <>
      <section className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.label}>Contact Us</p>
          <h1>Get In Touch</h1>
          <div className={styles.underline} />
          <a href="mailto:penelope@thetranslationpros.com" className={styles.email}>
            penelope@thetranslationpros.com
          </a>
          <p className={styles.phoneLabel}>Call Us At</p>
          <p className={styles.phone}>+353 (0)87 203 67 92</p>
        </div>
      </section>

      <iframe
        className={styles.map}
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38933.42147424655!2d-7.6543!3d52.3478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4842e5a0e3e2b7bf%3A0xa00c7a997317530!2sCarrick-on-Suir%2C%20Co.%20Tipperary!5e0!3m2!1sen!2sie!4v1"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Location map"
      />
    </>
  );
}
