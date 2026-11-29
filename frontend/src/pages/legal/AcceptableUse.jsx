
import LegalLayout from '../../components/legal/LegalLayout.jsx'

export default function AcceptableUse() {
  return (
    <LegalLayout
      title="Acceptable Use Policy"
      description="Rules designed to protect Moudel AI, its users and the wider research community."
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          1. Purpose
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          This policy establishes acceptable standards of conduct
          when accessing or using Moudel AI.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          2. Lawful Use
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          You must use Moudel AI in compliance with applicable laws,
          regulations, intellectual property rights and these terms.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          3. Prohibited Activities
        </h2>
        <ul className="list-disc space-y-3 pl-6 text-base leading-8 text-[#5F5B50] marker:text-[#3F2B94]">
          <li>Attempting unauthorised access to accounts, systems or data.</li>
          <li>Interfering with platform availability or security.</li>
          <li>Distributing malware or other harmful code.</li>
          <li>Using automated tools to abuse or overload the service.</li>
          <li>Scraping or extracting information in violation of applicable terms or rights.</li>
          <li>Infringing copyrights or other intellectual property rights.</li>
          <li>Impersonating another person or misusing another user's account.</li>
          <li>Using the service for unlawful or fraudulent purposes.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          4. Account Responsibility
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          You are responsible for activities carried out through
          your account and for keeping your credentials secure.
          Do not share access in a way that compromises another
          user's information or platform security.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          5. Platform Protection
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Do not probe, scan or test platform systems without
          express authorisation. Security testing must be conducted
          only within an authorised scope.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          6. Enforcement
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          We may investigate suspected violations and take reasonable
          action, including restricting access or suspending accounts,
          where necessary to protect the platform and its users.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          7. Reporting Issues
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          If you discover a security issue, suspected abuse or
          violation of this policy, contact:{' '}
          <strong>
            <a
              href="mailto:moudelai@gmail.com"
              className="font-medium text-[#3F2B94] underline decoration-[#3F2B94]/30 underline-offset-4 transition-colors hover:decoration-[#3F2B94]"
            >
              moudelai@gmail.com
            </a>
          </strong>
        </p>
      </section>
    </LegalLayout>
  )
}
