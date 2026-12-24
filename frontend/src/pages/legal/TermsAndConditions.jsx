import { Link } from 'react-router-dom'
import LegalLayout from '../../components/legal/LegalLayout.jsx'
import {
  CONTACT_EMAIL,
  COURTS_LOCATION,
  EFFECTIVE_DATE,
  MIN_AGE,
  NOTICE_DAYS,
  OPERATOR_NAME,
} from '../../config/legalDetails.js'

const operator = OPERATOR_NAME || 'the operator of Moudel AI'
const courts = COURTS_LOCATION
  ? `the courts in ${COURTS_LOCATION}`
  : 'the competent courts in India'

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

export default function TermsAndConditions() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      description="The agreement between you and Moudel AI for using the research workspace and ZERA."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="agreement" title="1. Our agreement">
        <P>
          These Terms and Conditions are an agreement between you and{' '}
          {operator} (“we”, “us”) for your use of the Moudel AI website,
          research workspace and the ZERA research assistant (the
          service). By creating an account or using the service, you
          agree to these terms.
        </P>
        <P>
          These terms also include the following, which apply to you when
          you use the service:
        </P>
        <List
          items={[
            'the Acceptable Use Policy, which sets out the rules for using the service;',
            'the Privacy Policy, which explains how we handle personal information;',
            'the Cookie Policy; and',
            'the Research Disclaimer, which explains the limits of research information and ZERA’s answers.',
          ]}
        />
        <P>
          If you do not agree, do not use the service.
        </P>
      </Section>

      <Section id="the-service" title="2. The service">
        <P>
          Moudel AI lets you find academic papers, organise them into
          collections, keep notes and ask ZERA research questions. The
          service is in early access, so features may change, be added or
          be removed as it develops. We do not currently charge for the
          service. If we introduce paid plans, we will tell you the price
          and terms before you pay.
        </P>
      </Section>

      <Section id="eligibility" title="3. Eligibility and your account">
        <List
          items={[
            `You must be at least ${MIN_AGE} years old to use the service.`,
            'You must give accurate information when you sign up and keep it up to date.',
            'You are responsible for keeping your login details safe and for everything that happens under your account.',
            'Tell us promptly if you think someone else has accessed your account.',
          ]}
        />
      </Section>

      <Section id="your-content" title="4. Your content">
        <P>
          Your content means the notes, tags, collections and questions
          you add to the service. You keep ownership of it. We do not
          claim to own it.
        </P>
        <P>
          You give us permission to host, store, process and display your
          content, and to send your questions to our AI provider, only so
          that we can run the service for you. This permission ends when
          your content is deleted, apart from the limited records we may
          keep as explained in our Privacy Policy.
        </P>
        <P>
          You are responsible for your content. You confirm that you have
          the right to add it and that it follows our Acceptable Use
          Policy. We are not required to monitor your content, but we may
          remove content that breaks the law or our policies.
        </P>
      </Section>

      <Section id="zera-outputs" title="5. ZERA and research information">
        <P>
          ZERA is an AI research assistant, and the papers shown in the
          service come from third-party sources. Answers and paper
          details can be wrong, incomplete or out of date, and ZERA may
          give similar answers to different people. You must check
          anything important against the original papers before you rely
          on it. Please read our{' '}
          <Link to="/research-disclaimer" className={linkClass}>
            Research Disclaimer
          </Link>
          .
        </P>
        <P>
          You may use ZERA’s answers for your own research and
          studies, subject to the law and the rights of others. We do not
          promise that an answer is original or free from third-party
          rights, and you are responsible for how you use it, including
          meeting the rules of your institution or publisher.
        </P>
      </Section>

      <Section id="third-party-content" title="6. Papers and third-party content">
        <P>
          Seeing a paper’s details in the service does not give you the
          right to copy or reuse the full text. You must follow the
          copyright and licence terms that apply to every paper and
          other third-party material you use.
        </P>
      </Section>

      <Section id="acceptable-use" title="7. Using the service properly">
        <P>
          You must follow our{' '}
          <Link to="/acceptable-use" className={linkClass}>
            Acceptable Use Policy
          </Link>
          . In summary, do not use the service unlawfully, do not try to
          get into other people’s accounts or our systems, do not
          overload it or collect data from it with automated tools, and
          do not infringe other people’s rights.
        </P>
      </Section>

      <Section id="our-rights" title="8. Our rights in the service">
        <P>
          The Moudel AI name, logo, design, software and other materials
          we create belong to us or our licensors. We give you a
          personal, non-exclusive, non-transferable and revocable licence
          to use the service for your own research while you follow these
          terms. These terms do not give you any other rights in the
          service, and they do not transfer ownership of your content or
          of third-party papers.
        </P>
        <P>
          If you send us feedback or suggestions, we may use them to
          improve the service without paying you or crediting you.
        </P>
      </Section>

      <Section id="availability" title="9. Availability and changes to the service">
        <P>
          We aim to keep the service available, but we cannot promise that
          it will always work, be free of errors or be available at any
          particular time. Third-party services we depend on may also be
          unavailable. We may change, suspend or stop any feature. If we
          plan to shut down the whole service, we will give you at least{' '}
          {NOTICE_DAYS} days’ notice where we can, so that you can save
          your work.
        </P>
      </Section>

      <Section id="ending-use" title="10. Ending your use">
        <P>
          You can stop using the service at any time. To delete your
          account and information, follow the steps on our{' '}
          <Link to="/data-deletion" className={linkClass}>
            Account &amp; Data Deletion
          </Link>{' '}
          page.
        </P>
        <P>
          We may restrict, suspend or end your access if you break these
          terms or our policies, if we need to for security or legal
          reasons, or if we stop offering the service. Where it is
          reasonable and lawful, we will tell you why. Sections that by
          their nature should continue after your access ends, such as
          those on ownership, disclaimers, liability and governing law,
          will continue.
        </P>
      </Section>

      <Section id="privacy" title="11. Privacy">
        <P>
          Our{' '}
          <Link to="/privacy" className={linkClass}>
            Privacy Policy
          </Link>{' '}
          explains what personal information we collect and how we use it.
          Agreeing to these terms is separate from any consent we ask for
          to use your information, such as for analytics, and you can
          change those choices at any time.
        </P>
      </Section>

      <Section id="disclaimers" title="12. Disclaimers">
        <P>
          To the extent the law allows, the service is provided “as is”
          and “as available”. We do not promise that it will meet your
          needs, or that research information or ZERA’s answers will be
          accurate, complete or suitable for any particular purpose.
        </P>
      </Section>

      <Section id="liability" title="13. Limits on our responsibility">
        <P>
          To the extent the law allows, we are not responsible for
          indirect or consequential loss, loss of data, or loss that
          results from relying on research information or ZERA’s answers
          without checking them. Nothing in these terms excludes or
          limits any liability that cannot lawfully be excluded or
          limited, or any rights you have under law that cannot be
          waived.
        </P>
      </Section>

      <Section id="reporting-content" title="14. Reporting content">
        <P>
          If you believe content on the service is unlawful or infringes
          your rights, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          with a link or description, and tell us why. We will review it
          and take action where the law or our policies require.
        </P>
      </Section>

      <Section id="changes" title="15. Changes to these terms">
        <P>
          We may update these terms as the service or the law changes. For
          significant changes, we will give you at least {NOTICE_DAYS}{' '}
          days’ notice through the service or by email before they take
          effect, and we may ask you to accept the updated terms before
          you continue. If you do not agree to the changes, stop using the
          service and ask us to delete your account. If you keep using the
          service after the changes take effect, you accept them.
        </P>
      </Section>

      <Section id="governing-law" title="16. Governing law and disputes">
        <P>
          These terms are governed by the laws of India. If we have a
          dispute, please contact us first at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          so we can try to resolve it. If we cannot, {courts} will have
          jurisdiction, subject to any rights you have under law to bring
          a claim somewhere else.
        </P>
      </Section>

      <Section id="general" title="17. General">
        <List
          items={[
            'If any part of these terms cannot be enforced, the rest still applies.',
            'If we do not enforce a right straight away, we have not given it up.',
            'You may not transfer your rights under these terms to anyone else. We may transfer ours as part of a sale or reorganisation of the business, and we will tell you if we do.',
            'These terms, with the policies listed in section 1, are the whole agreement between you and us about the service.',
          ]}
        />
      </Section>

      <Section id="contact" title="18. Contact">
        <P>
          Questions about these terms:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          .
        </P>
      </Section>
    </LegalLayout>
  )
}