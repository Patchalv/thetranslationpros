import type { Metadata } from 'next';
import CtaBar from '@/components/CtaBar';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About Us - Translation Pros',
  description: 'Meet Penelope Eades Alvarez — certified translator with 30+ years experience. Member of ITIA and Asetrad. Based in Carrick-on-Suir, Ireland.',
};

export default function About() {
  return (
    <>
      {/* Hero banner */}
      <div className={styles.heroBanner}>
        <div className={styles.heroText}>
          <h1>About Us</h1>
        </div>
      </div>

      {/* About content */}
      <section className={styles.about}>
        <div className={styles.aboutInner}>
          <h2 className={styles.aboutHeading}>About Translation Pros</h2>
          <div className={styles.underline} />

          <p className={styles.introText}>
            Translation Pros was founded in 2016 by Penelope Eades Alvarez. Relying on a small group
            of collaborators and a limited number of languages, our close-knit structure enables us
            to deliver a unique service and an assurance of quality to the highest possible standard.
            We respond quickly and flexibly to client requests, and provide a bespoke service geared
            to our clients&apos; individual terminology and needs.
          </p>

          <div className={styles.bio}>
            <div className={styles.bioLeft}>
              <h2>Penelope Eades Alvarez</h2>
              <p>Managing Director and Chief Translator</p>
              <img
                src="/images/penny.png"
                alt="Penelope Eades Alvarez"
                className={styles.bioImage}
              />
            </div>
            <div className={styles.bioRight}>
              <p>
                Penelope provides the majority of translation services herself. A certified legal
                translator, her experience in translating spans more than three decades and her
                background in international legal and financial affairs place her in a unique position
                not only as a translator, but as a language consultant and advisor. She has translated
                and edited several books. In recent years she has become increasingly involved in
                editing and proof-reading.
              </p>
              <p>
                Based in Ireland, Penelope has lived in Berlin, Paris and Madrid. She is a former
                director of broadcasting and translation services at Spanish National Radio&apos;s World
                Service, (REE) and Delegate-Director of European Radio International, a current
                affairs broadcasting service operating from Brussels. She lectured at the CEU San
                Pablo University in Madrid and was manager of multilingual financial and legal
                services at a trans-European trustee company for several years.
              </p>
              <p>
                Penelope is the translator of choice for a wide range of public and private
                enterprises, government departments, international corporations, legal and commercial
                entities, universities, publishers, film producers, artists and architects. She has
                translated and edited several books. She has also managed multilingual projects,
                involving voice-over production and editing. She is a member of the Executive
                Committee of the Irish Translators and Interpreters Association
                (<a href="https://www.translatorsassociation.ie/" target="_blank" rel="noopener noreferrer">ITIA</a>)
                and a member of the Spanish Association of Translators, Copy-Editors and Interpreters
                (<a href="https://asetrad.org/" target="_blank" rel="noopener noreferrer">Asetrad</a>).
              </p>
              <p>She was appointed Spanish Honorary Vice Consul in 2003.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBar
        title="Tell us about your project"
        text="Contact us for a free quotation or to discuss your translation requirements. Once we have a clear idea of your potential project, we will send you a quotation within 24 hours."
      />
    </>
  );
}
