import type { Metadata } from 'next';
import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
import CtaBar from '@/components/CtaBar';
import styles from './page.module.css';

function IconExpertise() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 8h24v28H5z" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <path d="M11 8V4h24v28h-6" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <line x1="10" y1="15" x2="24" y2="15" stroke="#ff7a00" strokeWidth="2"/>
      <line x1="10" y1="20" x2="24" y2="20" stroke="#ff7a00" strokeWidth="2"/>
      <line x1="10" y1="25" x2="20" y2="25" stroke="#ff7a00" strokeWidth="2"/>
    </svg>
  );
}

function IconQuality() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="17" cy="17" r="12" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <line x1="26" y1="26" x2="36" y2="36" stroke="#ff7a00" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

function IconMultilingual() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="2" y="22" fontFamily="Varela Round, sans-serif" fontSize="18" fontWeight="bold" fill="#ff7a00">A</text>
      <text x="20" y="34" fontFamily="Varela Round, sans-serif" fontSize="18" fontWeight="bold" fill="#ff7a00">文</text>
    </svg>
  );
}

function IconLanguage() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="16" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <ellipse cx="20" cy="20" rx="8" ry="16" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <line x1="4" y1="20" x2="36" y2="20" stroke="#ff7a00" strokeWidth="2"/>
    </svg>
  );
}

function IconCertified() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="16" r="12" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <path d="M14 26l-2 12 8-4 8 4-2-12" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <polyline points="14,16 18,20 26,12" stroke="#ff7a00" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconEditing() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 34l2-8L28 6l6 6L14 32z" stroke="#ff7a00" strokeWidth="2" fill="none"/>
      <line x1="24" y1="10" x2="30" y2="16" stroke="#ff7a00" strokeWidth="2"/>
    </svg>
  );
}

export const metadata: Metadata = {
  description: 'Professional translation, localisation and editing services in Ireland. Over 30 years experience. Spanish, French, Portuguese, Italian and more.',
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1>Professional Translation<br />Services</h1>
            <Link href="/contact" className="btn-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <div className={styles.heroLine} />

      {/* Expertise - first row of 3 */}
      <section className={styles.expertise}>
        <div className={styles.expertiseInner}>
          <h2 className={styles.expertiseHeading}>Offering Professional Translations Since 1994</h2>

          <div className={styles.threeCol}>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconExpertise /></div>
              <h3>Expertise</h3>
              <p>
                We have the expertise that can ensure that the quality of your original material is
                communicated in a style that reflects your professionalism and truly resonates with
                your target audience. With our wide-ranging experience and long-standing record, we
                have the knowledge and the skills to transfer the nuances of one language into
                another, creating translations of impeccable quality.
              </p>
            </div>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconQuality /></div>
              <h3>Quality</h3>
              <p>
                Professional experience, combined with dedication, attention to detail, commitment
                and language skills are the attributes we offer our clients. We act as bridges
                between you and your intended audience. With our expertise your message is
                communicated with the appropriate terminology and style in the target language,
                resulting in translations of the highest quality.
              </p>
            </div>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconMultilingual /></div>
              <h3>Multilingual Projects</h3>
              <p>
                We have the experience and know-how to deliver coherent and coordinated multilingual
                projects thanks to our network of translators, writers, editors and proof-readers
                working together as a unit. Do you have a multilingual recording project? Let us
                personally supervise and manage your multilingual voice-overs and recordings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Second row of 3 */}
      <section className={styles.expertise} style={{ paddingTop: 0 }}>
        <div className={styles.expertiseInner}>
          <div className={styles.threeCol}>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconLanguage /></div>
              <h3>Language Specialisation</h3>
              <p>
                Typically, the bulk of our work is in the four European languages, French, Italian,
                German and Spanish, with particular emphasis on Spanish-English and English-Spanish
                thanks to our large client base in Spain where we have been providing translation and
                editing services for many years to ministries, universities, architects, legal firms,
                businesses, marketing companies, etc.
              </p>
            </div>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconCertified /></div>
              <h3>Certified Translations</h3>
              <p>
                There is a growing demand in Ireland for the certified translation of legal and
                official documentation legal, state, contractual or immigration purposes. As an{' '}
                <a href="https://www.translatorsassociation.ie/" target="_blank" rel="noopener noreferrer">
                  ITIA Certified Legal Translator
                </a>
                , Penelope is authorised to provide official certified translations of legal
                documents such as birth, marriage and death certificates, academic transcripts,
                contracts, licences, wills, court rulings, powers of attorney, etc. from Spanish into
                English. Your certified translations will be accurate, delivered on time and handled
                with total privacy and confidentiality.
              </p>
            </div>
            <div className={styles.colCard}>
              <div className={styles.colIcon}><IconEditing /></div>
              <h3>Editing and Proofreading</h3>
              <p>
                After a thorough review by a professional editor/proof-reader, your text will stand
                up to the tough scrutiny of clients, publishers, retailers, and clients. It is a
                skill that translators develop with time and experience. And if your original
                translation project was not carried out by a native translator or if Machine
                Translation was involved, it is vital to opt for an editor, who will carefully review
                all the linguistic and style elements and ensure that the final translation represents
                a flawless reproduction of the original text.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us CTA */}
      <section className={styles.contactCta}>
        <div className={styles.contactCtaInner}>
          <h2>Contact Us</h2>
          <div className={styles.underline} />
          <p>
            Our services are provided through our project manager, Penelope Eades Alvarez. She will
            be happy to discuss your particular requirements and needs and ensure that, where
            necessary, your content is adapted to suit your target audience and consistent with your
            corporate brand and image.
          </p>
          <Link href="/contact" className="btn-orange">
            Contact Us
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Orange CTA bar */}
      <CtaBar
        title="Tell us about your project"
        text="Contact us for a free quotation or to discuss your translation requirements. Once we have a clear idea of your potential project, we will send you a quotation within 24 hours."
      />
    </>
  );
}
