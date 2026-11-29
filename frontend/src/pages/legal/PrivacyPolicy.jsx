
import LegalLayout from '../../components/legal/LegalLayout.jsx'

const headingClass =
  'font-serif text-2xl font-normal leading-snug tracking-tight text-[#20342E]'

const paragraphClass =
  'text-base leading-8 text-[#53645A]'

const listClass =
  'list-disc space-y-3 pl-6 text-base leading-8 text-[#53645A] marker:text-[#7555D9]'

const strongClass = 'font-semibold text-[#20342E]'

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="How Moudel AI collects, uses, stores and protects information when you use our research platform."
    >
      <section className="space-y-4">
        <h2 className={headingClass}>1. Introduction</h2>
        <p className={paragraphClass}>
          Moudel AI is a research discovery and workspace platform designed
          to help users discover academic research, organise papers and
          maintain continuity across their research activities.
        </p>
        <p className={paragraphClass}>
          This Privacy Policy explains how personal information is handled
          when you access or use Moudel AI. The service is currently operated
          under the Moudel AI name by [INSERT FULL LEGAL NAME OF OPERATOR].
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>2. Information We Collect</h2>
        <ul className={listClass}>
          <li>Account information, including email address and authentication identifiers.</li>
          <li>Profile information and user preferences.</li>
          <li>Saved research papers and collections.</li>
          <li>Research activity and workspace interactions.</li>
          <li>Search queries and technical information where recorded.</li>
          <li>Information you voluntarily provide when contacting us.</li>
        </ul>
        <p className={paragraphClass}>
          If additional features such as document uploads or research notes
          are introduced, their data handling practices will be disclosed
          before or when those features are used.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>3. How We Use Information</h2>
        <ul className={listClass}>
          <li>To create and maintain user accounts.</li>
          <li>To provide research discovery and workspace functionality.</li>
          <li>To save and organise papers and collections.</li>
          <li>To maintain platform security and prevent misuse.</li>
          <li>To respond to support and privacy requests.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>
          4. Infrastructure and Third-Party Services
        </h2>
        <p className={paragraphClass}>
          Moudel AI currently uses the following infrastructure and
          external services:
        </p>
        <ul className={listClass}>
          <li>
            <strong className={strongClass}>Supabase:</strong>{' '}
            Authentication and database services.
          </li>
          <li>
            <strong className={strongClass}>Render:</strong>{' '}
            Backend application hosting.
          </li>
          <li>
            <strong className={strongClass}>Vercel:</strong>{' '}
            Frontend application hosting.
          </li>
          <li>
            <strong className={strongClass}>OpenAlex:</strong>{' '}
            Academic research metadata and discovery.
          </li>
        </ul>
        <p className={paragraphClass}>
          These providers may process information as necessary to provide
          their services. Their applicable privacy policies and processing
          locations should also be reviewed.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>5. Cookies and Local Storage</h2>
        <p className={paragraphClass}>
          The platform may use browser storage and similar technologies
          for authentication, session management, security and essential
          functionality. Any analytics or advertising technologies, if
          introduced, will be disclosed separately.
        </p>
        <p className={paragraphClass}>
          See our Cookie Policy for further information.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>6. Data Sharing</h2>
        <p className={paragraphClass}>
          We do not intend to sell personal information. Information may
          be processed by infrastructure providers, disclosed where
          legally required, or shared when necessary to protect the
          platform and its users.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>7. Data Retention</h2>
        <p className={paragraphClass}>
          We retain information for as long as necessary to provide the
          service, maintain user accounts, meet legal obligations and
          resolve disputes. Actual retention periods depend on the
          information type and applicable operational requirements.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>8. Data Security</h2>
        <p className={paragraphClass}>
          We use appropriate technical and organisational safeguards
          intended to protect information against unauthorised access,
          loss, misuse or disclosure. No internet-based system can
          guarantee absolute security.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>9. Your Privacy Rights</h2>
        <p className={paragraphClass}>
          Subject to applicable law, you may request access to, correction
          of, or deletion of your personal information, withdraw consent
          where processing relies on consent, or raise a privacy grievance.
        </p>
        <p className={paragraphClass}>
          Contact us using the legal contact details below to submit a request.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>10. Children</h2>
        <p className={paragraphClass}>
          The intended minimum age for using Moudel AI must be confirmed
          before publication. Do not create an account if you are below
          the age specified in our eligibility requirements.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>11. Changes to This Policy</h2>
        <p className={paragraphClass}>
          We may update this policy when our platform, processing practices
          or legal obligations change. The revised version will be published
          on this page with an updated date.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>12. Contact</h2>
        <p className={paragraphClass}>
          Privacy and legal enquiries:{' '}
          <strong>
            <a
              href="mailto:moudelai@gmail.com"
              className="font-semibold text-[#7555D9] underline decoration-[#7555D9]/30 underline-offset-4 transition-colors hover:decoration-[#7555D9]"
            >
              moudelai@gmail.com
            </a>
          </strong>
        </p>
        {/* <p>
          Legal operator: [INSERT FULL LEGAL NAME OF FOUNDER OR OPERATING ENTITY]
        </p> */}
      </section>
    </LegalLayout>
  )
}
