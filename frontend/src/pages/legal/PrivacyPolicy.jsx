import { Link } from 'react-router-dom'
import LegalLayout from '../../components/legal/LegalLayout.jsx'
import {
  AI_PROVIDER,
  ANALYTICS,
  BACKUP_DAYS,
  COMPLETION_DAYS,
  CONTACT_EMAIL,
  DATA_REGION,
  EFFECTIVE_DATE,
  MIN_AGE,
  OPERATOR_NAME,
  RESPONSE_DAYS,
} from '../../config/legalDetails.js'

const operator = OPERATOR_NAME || 'the Moudel AI team'
const aiName = AI_PROVIDER || 'a third-party AI model provider'
const analyticsName = ANALYTICS.provider || 'a third-party analytics service'

const headingClass =
  'font-serif text-2xl font-normal leading-snug tracking-tight text-[#20342E]'

const bodyClass = 'text-base leading-7 text-[#20342E]'

const linkClass =
  'font-medium text-[#20342E] underline decoration-[#B8D7C5] underline-offset-4 transition-colors duration-150 hover:decoration-[#7555D9] motion-reduce:transition-none'

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className={headingClass}>{title}</h2>
      {children}
    </section>
  )
}

function P({ children }) {
  return <p className={bodyClass}>{children}</p>
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-2.5 pl-6 text-base leading-7 text-[#20342E] marker:text-[#7555D9]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function DefList({ items }) {
  return (
    <dl className="border-t border-[#D7E0D8]">
      {items.map((item) => (
        <div
          key={item.term}
          className="grid gap-1 border-b border-[#D7E0D8] py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6"
        >
          <dt className="text-base font-medium leading-7 text-[#20342E]">
            {item.term}
          </dt>
          <dd className="m-0 text-base leading-7 text-[#20342E]">
            {item.text}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="What personal information Moudel AI collects, why, who we share it with, and the choices you have."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="who-we-are" title="1. Who we are">
        <P>
          Moudel AI is a research workspace for finding academic papers,
          organising them into collections and keeping notes and questions
          together. It is operated by {operator}, based in India
          (“we”, “us”).
        </P>
        <P>
          This policy explains what personal information we collect when
          you use Moudel AI, why we collect it, who we share it with and
          how you can control it. For privacy questions, requests or
          complaints, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          .
        </P>
      </Section>

      <Section id="what-we-collect" title="2. What we collect">
        <DefList
          items={[
            {
              term: 'Account details',
              text: 'Your email address and, if you sign up with email, a password. Passwords are stored by our authentication provider in hashed form, so we cannot read them. If you use “Continue with Google”, Google shares your email address and basic profile details, such as your name.',
            },
            {
              term: 'Agreement records',
              text: 'The version of our Terms and Conditions you accepted and when you accepted it.',
            },
            {
              term: 'Your workspace',
              text: 'The papers you save, your collections, any notes or tags you add, and recent activity such as papers you have viewed.',
            },
            {
              term: 'Searches and ZERA',
              text: 'The search terms you use to find papers, and the questions you ask ZERA and the answers it produces, where we record them.',
            },
            {
              term: 'Technical data',
              text: 'Your IP address, browser and device type, and basic request logs. These are generated when you connect to the service and are kept by our hosting providers.',
            },
            {
              term: 'Analytics (optional)',
              text: 'Information about how you use our pages, collected only if you accept analytics in the cookie banner. See our Cookie Policy.',
            },
            {
              term: 'Messages to us',
              text: 'What you send us when you email us, including your email address.',
            },
          ]}
        />
        <P>
          We do not ask you for sensitive information such as health
          records or financial details. Please do not enter them in your
          notes or in questions to ZERA.
        </P>
      </Section>

      <Section id="how-we-use-it" title="3. Why we use it">
        <List
          items={[
            'To create your account, log you in and provide the workspace, search and ZERA features you asked for.',
            'To save your papers, collections and notes so you can come back to them.',
            'To keep the service secure, prevent abuse and fix problems.',
            'To understand how the service is used and improve it, but only if you have accepted analytics.',
            'To answer your messages and handle privacy requests.',
            'To meet our legal obligations.',
          ]}
        />
        <P>
          Where we rely on your consent, such as for analytics, you can
          withdraw it at any time. We use your information for these
          purposes only, and we do not use it for advertising.
        </P>
      </Section>

      <Section id="zera-and-ai" title="4. ZERA and AI processing">
        <P>
          When you ask ZERA a question, we send it to {aiName}, which
          generates the answer. We also search academic sources to find
          papers related to your question, and may send search terms to
          OpenAlex for that purpose. We do not send your email address or
          other account details to these services.
        </P>
        <P>
          ZERA can be wrong, so check its answers against the original
          papers. Do not put confidential, personal or sensitive
          information in your questions. See our{' '}
          <Link to="/research-disclaimer" className={linkClass}>
            Research Disclaimer
          </Link>
          .
        </P>
      </Section>

      <Section id="who-we-share-with" title="5. Who we share it with">
        <P>
          We use these service providers to run Moudel AI. They process
          your information for us and only to provide their service:
        </P>
        <List
          items={[
            'Supabase: sign-in and our database.',
            'Vercel: hosting for the website.',
            'Render: hosting for our backend.',
            `${aiName}: generating ZERA answers.`,
            'OpenAlex: academic paper data, used to find papers.',
            'Google: sign-in, if you choose “Continue with Google”.',
            `${analyticsName}: usage analytics, only if you accept them.`,
          ]}
        />
        <P>
          We do not sell your personal information. We may also share it
          where the law requires it, to respond to valid legal requests,
          to protect the rights, safety or security of our users or the
          service, or as part of a sale or reorganisation of the
          business. In that case, we will tell you and this policy will
          continue to apply to your information.
        </P>
      </Section>

      <Section id="transfers" title="6. Where your information is stored">
        <P>
          Our service providers may store and process your information
          outside India.
          {DATA_REGION
            ? ` Our main database is hosted in ${DATA_REGION}.`
            : ''}{' '}
          We transfer information only as the law allows.
        </P>
      </Section>

      <Section id="cookies" title="7. Cookies and browser storage">
        <P>
          We use browser storage to keep you signed in and to remember your
          cookie choice, and, if you accept it, for analytics. Our{' '}
          <Link to="/cookies" className={linkClass}>
            Cookie Policy
          </Link>{' '}
          lists each one.
        </P>
      </Section>

      <Section id="retention" title="8. How long we keep it">
        <List
          items={[
            'Account and workspace information: for as long as your account is open. When you ask us to delete it, we do so within ' +
              COMPLETION_DAYS +
              ' days. See our Account & Data Deletion page.',
            `Backups: copies in our backups are overwritten within ${BACKUP_DAYS} days after deletion.`,
            'Records of agreement to our Terms and of deletion requests: kept so that we can show we handled your information properly.',
            'Hosting and security logs: kept by our hosting providers for the periods set out in their own policies.',
            'Emails you send us: for as long as needed to deal with your request.',
          ]}
        />
        <P>
          We may keep some information for longer where the law requires
          it, or to resolve a dispute or defend a legal claim. You can ask
          for deletion at any time on our{' '}
          <Link to="/data-deletion" className={linkClass}>
            Account &amp; Data Deletion
          </Link>{' '}
          page.
        </P>
      </Section>

      <Section id="security" title="9. How we protect it">
        <P>
          We protect your information with measures such as encrypted
          connections (HTTPS), hashed passwords and limits on who can
          access it. No online service is completely secure, so we cannot
          guarantee absolute security. If a data breach affects you, we
          will tell you and the authorities as the law requires.
        </P>
      </Section>

      <Section id="your-rights" title="10. Your rights">
        <P>Subject to applicable law, you can:</P>
        <List
          items={[
            'ask for a summary of the personal information we hold about you;',
            'ask us to correct information that is wrong or incomplete;',
            'ask us to delete your information;',
            'withdraw a consent you gave us, for example for analytics;',
            'nominate someone to exercise these rights for you if you die or cannot act for yourself; and',
            'make a complaint about how we handle your information.',
          ]}
        />
        <P>
          To use any of these rights, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          from the email address on your account. We will reply within{' '}
          {RESPONSE_DAYS} days.
        </P>
      </Section>

      <Section id="complaints" title="11. Grievances and complaints">
        <P>
          If you have a concern about your information, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          and we will investigate and reply within {RESPONSE_DAYS} days.
          If we do not resolve it, you may be able to complain to the Data
          Protection Board of India. We ask that you contact us first.
        </P>
      </Section>

      <Section id="children" title="12. Children">
        <P>
          Moudel AI is for people aged {MIN_AGE} and over. Do not create
          an account if you are younger. If we learn that we hold
          information about someone under {MIN_AGE}, we will delete it.
        </P>
      </Section>

      <Section id="changes" title="13. Changes to this policy">
        <P>
          We may update this policy as the service or the law changes. We
          will post the new version here with a new effective date. If a
          change is significant, we will also tell you through the service
          or by email.
        </P>
      </Section>
    </LegalLayout>
  )
}