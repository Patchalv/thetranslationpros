'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "I have had the pleasure on many occasions of using Translation Pro\u2019s Spanish and French translation services with various clients over the years. I would highly recommend her services as she is the complete professional. Penelope always meets deadlines and no assignment is too big or too small for her. If you expect the best, talk to Penelope \u2013 you won\u2019t be disappointed",
    name: 'Parfrey Murphy',
    role: 'Chartered Accountant',
    image: '/images/pm-logo.png',
  },
  {
    quote: "Getting accurate and timely translation of commercial documents is essential in business. Contracts for pricing or supply, or conditions of sale that are misread or misunderstood can be very costly for any company. Translation Pros has provided an excellent and speedy service to Mileeven Fine Foods, ensuring that there is no misunderstanding of pricing or delivery requirements in export orders. Mileeven Fine Foods would recommend the use of Translation Pros as the best choice for ensuring that all the t\u2019s are crossed and the i\u2019s dotted before you commit to your export or import business",
    name: 'Eilis Gough',
    role: 'CEO, Mileeven Fine Foods',
    image: '/images/mileeven.png',
  },
  {
    quote: 'Translation means finding your \u201cvoice\u201d in another language. I have found my \u201cvoice\u201d in English. Since Penelope from Translation Pros has become \u201cmy voice\u201d, many of my most demanding friends, clients and professors have praised the wonderful translations of my work in English. Thank you Penelope and Translation Pros!',
    name: 'Alberto Campo Baeza',
    role: 'Architect, Author and University Professor',
    image: '/images/alberto.jpg',
  },
  {
    quote: "We have been using Penelope\u2019s translation services for a number of years. I have always found her work to be of the highest standard. She is efficient, amenable, readily accessible and reliable. On occasion, a client will need to have a document translated quickly, this is never a problem, it will be prioritised as urgent and completed accordingly.",
    name: 'Tom McGrath',
    role: 'Notary Dublin',
    image: '/images/tom.jpg',
  },
  {
    quote: "Penelope Eades-Alvarez from Translation Pros is one of the most sought-after translators in Spain\u2026 it is difficult to find a person of her experience, renown and work-ethic in the sector today.",
    name: 'Almudena Barrio',
    role: 'Audio Contact International',
    image: '',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>What clients say</h2>
        <div className={styles.underline} />

        <div className={styles.carousel}>
          <button className={styles.arrow} onClick={prev} aria-label="Previous">&lsaquo;</button>

          <div className={styles.slide}>
            <p className={styles.quote}>{t.quote}</p>
            <div className={styles.authorInfo}>
              {t.image && (
                <img src={t.image} alt={t.name} className={styles.authorImage} />
              )}
              <div className={styles.authorText}>
                <div className={styles.authorName}>{t.name}</div>
                <div className={styles.authorRole}>{t.role}</div>
              </div>
            </div>
          </div>

          <button className={styles.arrow} onClick={next} aria-label="Next">&rsaquo;</button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
