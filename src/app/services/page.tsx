import type { Metadata } from 'next';
import Testimonials from '@/components/Testimonials';
import CtaBar from '@/components/CtaBar';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Services - Translation Pros',
  description: 'Document translation, certified translations, website localisation, technical translation, video transcription and editing services.',
};

const services = [
  { title: 'Document Translation', image: '/images/service-document.jpg' },
  { title: 'Certified Translations', image: '/images/service-certified.jpg' },
  { title: 'Website Translations', image: '/images/service-website.jpg' },
  { title: 'Technical Translation', image: '/images/service-technical.jpg' },
  { title: 'Video Transcription', image: '/images/service-video.jpg' },
  { title: 'Localisation', image: '/images/service-localisation.jpg' },
];

export default function Services() {
  return (
    <>
      <section className={styles.intro}>
        <div className={styles.introInner}>
          <h1>A Wide Range of Services</h1>
          <div className={styles.underline} />
          <p>
            We offer a large variety of professional translation and localisation services. If you
            don&apos;t see what you are looking for below then please don&apos;t hesitate to contact us.
          </p>
        </div>
      </section>

      <div className={styles.grid}>
        {services.map((s) => (
          <div key={s.title} className={styles.tile}>
            <img src={s.image} alt={s.title} />
            <div className={styles.tileText}>
              {s.title.toUpperCase()} <span>&rarr;</span>
            </div>
          </div>
        ))}
      </div>

      <Testimonials />

      <CtaBar
        title="How can we help you?"
        text="If you are interested in working with us on a project then please get in touch so we can best inform you about what options we can offer."
      />
    </>
  );
}
