'use client';

import Link from 'next/link';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  return (
    <form
      className={styles.form}
      action="https://formspree.io/f/xeekyldl"
      method="POST"
      encType="multipart/form-data"
    >
      <div className={styles.field}>
        <input type="text" name="name" placeholder="Full Name" required />
      </div>
      <div className={styles.field}>
        <input type="text" name="company" placeholder="Name of Company/Organisation" />
      </div>
      <div className={styles.field}>
        <input type="email" name="email" placeholder="Email" required />
      </div>
      <div className={styles.field}>
        <textarea name="message" placeholder="Message" required />
      </div>
      <div className={styles.field}>
        <input type="file" name="documents" multiple />
      </div>
      <div className={styles.checkbox}>
        <input type="checkbox" id="privacy" name="privacy" required />
        <label htmlFor="privacy">
          I have read and agree to the <Link href="/privacy-policy">Privacy Policy</Link>
        </label>
      </div>
      <button type="submit" className={styles.submit}>Send</button>
    </form>
  );
}
