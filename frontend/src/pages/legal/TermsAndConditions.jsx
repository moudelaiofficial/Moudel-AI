
import LegalLayout from '../../components/legal/LegalLayout.jsx'

const headingClass =
  'font-serif text-2xl font-normal leading-snug tracking-tight text-[#20342E]'

const paragraphClass =
  'text-base leading-8 text-[#53645A]'

export default function TermsAndConditions() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      description="The terms governing access to and use of the Moudel AI research platform."
    >
      <section className="space-y-4">
        <h2 className={headingClass}>1. Acceptance of Terms</h2>
        <p className={paragraphClass}>
          By accessing or using Moudel AI, you agree to these Terms and
          Conditions and our Privacy Policy. If you do not agree, you
          must discontinue use of the platform.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>2. About Moudel AI</h2>
        <p className={paragraphClass}>
          Moudel AI provides research discovery, paper organisation,
          saved collections and related workspace functionality.
          Features may change as the platform develops.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>3. Eligibility and Accounts</h2>
        <p className={paragraphClass}>
          You must meet the minimum age and eligibility requirements
          published by Moudel AI. You are responsible for maintaining
          the confidentiality of your account credentials and for
          activity carried out through your account.
        </p>
        <p className={paragraphClass}>
          You must provide accurate account information and notify us
          if you suspect unauthorised account access.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>4. Acceptable Use</h2>
        <p className={paragraphClass}>
          You agree not to use the platform for unlawful purposes,
          attempt unauthorised access, interfere with platform
          operations, distribute malicious code or infringe third-party
          rights.
        </p>
        <p className={paragraphClass}>
          See our Acceptable Use Policy for further details.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>
          5. Research Content and Third-Party Sources
        </h2>
        <p className={paragraphClass}>
          Research metadata and discovery results may originate from
          external services, including OpenAlex. Availability of metadata
          does not mean that the associated paper or full text is free
          from copyright or licensing restrictions.
        </p>
        <p className={paragraphClass}>
          Users are responsible for respecting the rights and licences
          applicable to third-party research materials.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>6. Intellectual Property</h2>
        <p className={paragraphClass}>
          The Moudel AI name, branding, platform design and original
          platform materials are owned by or licensed to the platform
          operator, subject to applicable third-party rights.
        </p>
        <p className={paragraphClass}>
          These terms do not transfer ownership of user content or
          third-party research materials.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>7. Service Availability</h2>
        <p className={paragraphClass}>
          We aim to maintain reliable access but do not guarantee
          uninterrupted availability, error-free operation or
          continuous availability of third-party research services.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>8. Suspension and Termination</h2>
        <p className={paragraphClass}>
          We may restrict or suspend access where reasonably necessary
          to address security risks, suspected misuse, legal requirements
          or violations of these terms.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>9. Disclaimers</h2>
        <p className={paragraphClass}>
          Moudel AI is a research assistance platform. Research results,
          summaries and other information should be independently
          evaluated. The platform does not guarantee the accuracy,
          completeness or suitability of research information.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>10. Limitation of Liability</h2>
        <p className={paragraphClass}>
          To the extent permitted by applicable law, the platform
          operator is not responsible for indirect or consequential
          losses arising from use of the service. Nothing in these
          terms excludes liability that cannot lawfully be excluded.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>11. Changes to These Terms</h2>
        <p className={paragraphClass}>
          We may update these terms as the service evolves. Continued
          use after revised terms take effect constitutes acceptance
          where legally permissible.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>
          12. Governing Law and Contact
        </h2>
        <p className={paragraphClass}>
          These terms are intended to be governed by the laws of India,
          subject to applicable mandatory legal protections. The
          appropriate jurisdiction and dispute-resolution provisions
          must be confirmed before publication.
        </p>
        <p className={paragraphClass}>
          Contact:{' '}
          <a
            href="mailto:moudelai@gmail.com"
            className="font-medium text-[#7555D9] underline decoration-[#7555D9]/30 underline-offset-4 transition-colors hover:decoration-[#7555D9]"
          >
            moudelai@gmail.com
          </a>
        </p>
        {/* <p>Legal operator: [INSERT FULL LEGAL NAME]</p> */}
      </section>
    </LegalLayout>
  )
}
