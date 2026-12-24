import LegalLayout from '../../components/legal/LegalLayout.jsx'

// Keep in sync with LEGAL_VERSIONS and bump both when the wording changes.
const EFFECTIVE_DATE = '24 December 2026'
const CONTACT_EMAIL = 'moudelai@gmail.com'

// Fill these in with what PageTracker / AnalyticsConsent actually use.
const ANALYTICS = {
  provider: '', // e.g. 'Google Analytics 4'
  providerPolicyUrl: '', // the provider's privacy policy URL
  retention: '', // e.g. '14 months'
}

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

const storageRows = [
  {
    name: 'Sign-in session',
    purpose:
      'Keeps you logged in and secures your account. Set by our authentication provider, Supabase.',
    type: 'Essential',
    duration: 'Until you log out or the session expires',
  },
  {
    name: 'Your cookie choice',
    purpose: 'Remembers whether you accepted or declined analytics.',
    type: 'Essential',
    duration: 'Until you change your choice or clear your browser data',
  },
  {
    name: 'Usage analytics',
    purpose: `Shows us how pages are used so we can fix problems and improve the service, using ${analyticsName}.`,
    type: 'Optional. Only with your consent',
    duration:
      ANALYTICS.retention ||
      'Set by the analytics provider',
  },
]

export default function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="What cookies and browser storage Moudel AI uses, and how to control them."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="about" title="1. About this policy">
        <P>
          This policy explains how Moudel AI uses cookies and similar
          technologies, such as your browser’s local storage, when you
          use our website and research workspace. It should be read
          together with our Privacy Policy, which explains how we handle
          personal information more generally.
        </P>
      </Section>

      <Section id="what-they-are" title="2. What these technologies are">
        <P>
          Cookies are small files that a website stores in your browser.
          Local storage is a similar browser feature that lets a website
          keep information on your device. We refer to both as
          “cookies” or “browser storage” in this policy.
        </P>
      </Section>

      <Section id="what-we-use" title="3. What we use">
        <P>
          This table lists the browser storage we use and why.
        </P>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6 text-[#20342E]">
            <caption className="sr-only">
              Cookies and browser storage used by Moudel AI
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="border-b border-[#B8C8BC] bg-[#E8EEE8] px-3 py-2.5 font-semibold"
                >
                  What
                </th>
                <th
                  scope="col"
                  className="border-b border-[#B8C8BC] bg-[#E8EEE8] px-3 py-2.5 font-semibold"
                >
                  Why we use it
                </th>
                <th
                  scope="col"
                  className="border-b border-[#B8C8BC] bg-[#E8EEE8] px-3 py-2.5 font-semibold"
                >
                  Type
                </th>
                <th
                  scope="col"
                  className="border-b border-[#B8C8BC] bg-[#E8EEE8] px-3 py-2.5 font-semibold"
                >
                  How long
                </th>
              </tr>
            </thead>
            <tbody>
              {storageRows.map((row) => (
                <tr key={row.name} className="align-top">
                  <th
                    scope="row"
                    className="border-b border-[#D7E0D8] px-3 py-3 font-medium"
                  >
                    {row.name}
                  </th>
                  <td className="border-b border-[#D7E0D8] px-3 py-3">
                    {row.purpose}
                  </td>
                  <td className="border-b border-[#D7E0D8] px-3 py-3">
                    {row.type}
                  </td>
                  <td className="border-b border-[#D7E0D8] px-3 py-3">
                    {row.duration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="essential" title="4. Essential storage">
        <P>
          The sign-in session and your cookie choice are needed for the
          service to work, so we use them without asking for consent. If
          you block or delete them, you may be logged out or asked for your
          cookie choice again, and parts of the workspace may stop working.
        </P>
      </Section>

      <Section id="analytics" title="5. Optional analytics">
        <P>
          We only use analytics if you accept them in the cookie banner.
          Until then, no analytics are loaded. If you accept, {analyticsName}{' '}
          collects information about how you use the pages, such as which
          pages you visit, in order to help us understand and improve the
          service.
        </P>
        <P>
          We do not use advertising cookies, and we do not sell your
          personal information.
        </P>
        {ANALYTICS.providerPolicyUrl ? (
          <P>
            You can read how {analyticsName} handles data in its{' '}
            <a
              href={ANALYTICS.providerPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              privacy policy
            </a>
            .
          </P>
        ) : null}
      </Section>

      <Section id="your-choices" title="6. Your choices">
        <List
          items={[
            'Accept or decline analytics in the cookie banner. Declining is as easy as accepting, and the service works the same either way.',
            'Change your mind at any time. Clear this site’s data in your browser, and the banner will appear again so you can choose differently.',
            'Use your browser settings to block or delete cookies and local storage. Instructions are in your browser’s help pages.',
          ]}
        />
        <P>
          If you withdraw consent, we stop using analytics from that point
          on. Information collected before then is handled as described in
          our Privacy Policy.
        </P>
      </Section>

      <Section id="third-parties" title="7. Third-party services">
        <P>
          Some services we use set their own storage, and their own
          policies apply to it:
        </P>
        <List
          items={[
            'Supabase, which provides sign-in and our database.',
            'Google, if you choose “Continue with Google”. Google sets its own cookies on its sign-in pages.',
            `${analyticsName}, if you accept analytics.`,
          ]}
        />
      </Section>

      <Section id="changes" title="8. Changes to this policy">
        <P>
          We will update this policy if the storage we use changes, and
          post the new version here with a new effective date. If we add a
          new kind of optional storage, we will ask for your consent again
          before using it.
        </P>
      </Section>

      <Section id="contact" title="9. Contact">
        <P>
          For questions about this policy, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          .
        </P>
      </Section>
    </LegalLayout>
  )
}