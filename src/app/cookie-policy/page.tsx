import type { Metadata } from 'next';
import styles from '../privacy-policy/page.module.css';

export const metadata: Metadata = {
  title: 'Cookie Policy - Translation Pros',
};

export default function CookiePolicy() {
  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <h1>Cookie Policy</h1>

        <h2>Use of &lsquo;cookies&rsquo;</h2>
        <p>
          Like many other websites, the Translation Pros website uses cookies. A Cookie is a small
          file of letters and numbers sent by an organisation which asks permission from your browser
          to be placed on your hard drive to allow that website to recognise when you visit. We only
          use this information for statistical analysis purposes. Overall, cookies help us provide
          you with a better website by enabling us to monitor which pages you find useful and which
          you do not. A cookie in no way gives us access to your computer or any information about
          you, other than the data you choose to share with us. They collect statistical data about
          your browsing actions and patterns and do not identify you as an individual.
        </p>
        <p>
          For example, we use Google Analytics to research user activities on our website in order to
          enhance its performance and usability. In the course of conducting this research Google
          places a First Party session &lsquo;cookie&rsquo; on your browser and collects aggregate
          information to enable us to see what people view on the website and for how long. The use
          of cookies enables us to improve our website, deliver effective marketing and offer a more
          personalised service. You can choose to accept or decline cookies.
        </p>
        <p>
          It is possible to switch off cookies by adjusting your browser preferences or using a
          dedicated browser extension.
        </p>
        <p>
          To find out more about how to manage cookies through your chosen browser go to{' '}
          <a href="https://allaboutcookies.org" target="_blank" rel="noopener noreferrer">
            allaboutcookies.org
          </a>
        </p>
      </div>
    </section>
  );
}
