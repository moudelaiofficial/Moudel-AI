
import LegalLayout from '../../components/legal/LegalLayout.jsx'

const headingClass =
  'font-serif text-2xl font-normal leading-snug tracking-tight text-[#20342E]'

const paragraphClass =
  'text-base leading-8 text-[#53645A]'

const listClass =
  'list-disc space-y-3 pl-6 text-base leading-8 text-[#53645A] marker:text-[#7555D9]'

export default function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="Information about cookies, browser storage and similar technologies used by Moudel AI."
    >
      <section className="space-y-4">
        <h2 className={headingClass}>1. Introduction</h2>
        <p className={paragraphClass}>
          This Cookie Policy explains how Moudel AI may use cookies,
          local storage, session storage and similar browser technologies
          when you access the platform.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>2. What Are Cookies?</h2>
        <p className={paragraphClass}>
          Cookies are small data files stored by your browser. Similar
          technologies can store information locally to support
          authentication, preferences and website functionality.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>
          3. How We May Use These Technologies
        </h2>
        <ul className={listClass}>
          <li>Maintaining authenticated sessions.</li>
          <li>Supporting account security.</li>
          <li>Remembering essential application preferences.</li>
          <li>Supporting the operation of the platform.</li>
        </ul>
        <p className={paragraphClass}>
          The exact technologies used depend on the authentication
          configuration and deployed application.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>4. Analytics and Tracking</h2>
        <p className={paragraphClass}>
          The use of analytics, advertising or behavioural tracking
          technologies has not yet been confirmed for this policy.
          Any such technologies must be identified and disclosed
          accurately before this page is published.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>5. Managing Browser Storage</h2>
        <p className={paragraphClass}>
          You can manage or clear cookies and browser storage through
          your browser settings. Blocking essential storage may affect
          login, session management or other platform functionality.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>6. Third-Party Services</h2>
        <p className={paragraphClass}>
          Moudel AI uses external infrastructure and service providers.
          Their own technologies and privacy practices may also apply
          when their services are used.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>7. Updates</h2>
        <p className={paragraphClass}>
          This policy may be updated when our use of browser storage
          or tracking technologies changes.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>8. Contact</h2>
        <p className={paragraphClass}>
          Contact:{' '}
          <a
            href="mailto:moudelai@gmail.com"
            className="font-medium text-[#7555D9] underline decoration-[#7555D9]/30 underline-offset-4 transition-colors hover:decoration-[#7555D9]"
          >
            moudelai@gmail.com
          </a>
        </p>
      </section>
    </LegalLayout>
  )
}
