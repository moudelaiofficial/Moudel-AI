import LegalLayout from '../../components/legal/LegalLayout.jsx'

// Keep in sync with LEGAL_VERSIONS and bump both when the wording changes.
const EFFECTIVE_DATE = '24 December 2026'
const CONTACT_EMAIL = 'moudelai@gmail.com'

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

export default function AcceptableUse() {
  return (
    <LegalLayout
      title="Acceptable Use Policy"
      description="The rules for using Moudel AI, including its research assistant, ZERA."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="about" title="1. About this policy">
        <P>
          This policy applies to everyone who uses the Moudel AI website,
          research workspace and the ZERA research assistant (together,
          the service). It forms part of our Terms and Conditions and
          should be read with our Privacy Policy and Research Disclaimer.
          If this policy and the Terms and Conditions conflict, the Terms
          and Conditions apply.
        </P>
        <P>
          By creating an account or using the service, you agree to follow
          these rules.
        </P>
      </Section>

      <Section id="lawful-use" title="2. Use the service lawfully">
        <P>
          You must use the service in line with the laws of India and the
          laws that apply where you live. Do not use it for anything
          unlawful, fraudulent or harmful to other people.
        </P>
      </Section>

      <Section id="your-account" title="3. Your account">
        <List
          items={[
            'Give accurate information when you sign up.',
            'Keep your password and login details to yourself, and do not let others use your account.',
            'Tell us promptly at the email address below if you think someone else has accessed your account.',
            'Do not create accounts by automated means, or create new accounts to get around a suspension or a limit.',
          ]}
        />
        <P>
          You are responsible for what happens under your account.
        </P>
      </Section>

      <Section id="your-content" title="4. Content you add">
        <P>
          You can add notes, tags, collections and questions to the
          service. You must have the right to add that content. Do not add
          content that:
        </P>
        <List
          items={[
            'is unlawful or encourages or incites an unlawful act;',
            'infringes someone else’s copyright, trademark or other intellectual property rights;',
            'is defamatory, harassing, hateful or threatening towards a person or group;',
            'is obscene or sexually explicit, or sexualises or exploits children in any way;',
            'includes other people’s personal or confidential information that you have no right to share;',
            'impersonates a person or organisation, or is meant to deceive others about who you are or where the content comes from;',
            'contains malware or code designed to damage or gain unauthorised access to systems; or',
            'threatens the sovereignty, integrity, security or public order of India, as prohibited by Indian law.',
          ]}
        />
      </Section>

      <Section id="using-zera" title="5. Using ZERA responsibly">
        <P>
          ZERA is an AI research assistant. It can make mistakes, so
          treat what it produces as a starting point, not a finished or
          verified result. When you use ZERA you agree not to:
        </P>
        <List
          items={[
            'ask it to produce content that breaks section 4 or any law, including malware, fraud or harassment material;',
            'try to bypass its safeguards, or to extract its hidden instructions or other users’ information;',
            'enter other people’s sensitive personal data, or confidential material you are not allowed to share;',
            'rely on its output as professional medical, legal or financial advice; or',
            'present its output as checked, peer-reviewed or published research without verifying it against the sources yourself.',
          ]}
        />
        <P>
          If you use ZERA output in academic or professional work, you are
          responsible for checking it, citing the original sources and
          following the rules of your institution or publisher. See also
          our Research Disclaimer.
        </P>
      </Section>

      <Section id="third-party-sources" title="6. Papers and third-party content">
        <P>
          The service links to and summarises academic papers and metadata
          that belong to other people and organisations. Follow the
          licences and terms that apply to those papers. Do not use the
          service to bulk download, republish or redistribute copyrighted
          material in a way those terms do not allow.
        </P>
      </Section>

      <Section id="automated-use" title="7. Automated access and misuse">
        <P>You must not:</P>
        <List
          items={[
            'use bots, scrapers or other automated tools to collect data from the service, or to send large numbers of requests;',
            'overload, disrupt or degrade the service or its infrastructure;',
            'bypass rate limits, usage limits or access controls;',
            'resell, sublicense or share access to the service without our written permission; or',
            'copy, decompile or reverse engineer any part of the service, except where the law allows it despite this restriction.',
          ]}
        />
      </Section>

      <Section id="security-research" title="8. Security testing and reporting vulnerabilities">
        <P>
          Do not probe, scan or test our systems, or try to access other
          users’ accounts or data, without our written permission.
        </P>
        <P>
          If you find a security vulnerability, please email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          with enough detail to reproduce it. Please do not access more
          data than you need to confirm the issue, do not change or delete
          data, and give us reasonable time to fix the problem before you
          share it publicly. We will treat good-faith reports that follow
          these steps as helpful, not hostile.
        </P>
      </Section>

      <Section id="enforcement" title="9. If this policy is broken">
        <P>
          If we believe this policy has been broken, we may investigate
          and take proportionate action. Depending on the situation, that
          can include:
        </P>
        <List
          items={[
            'removing or disabling access to content;',
            'limiting features or usage;',
            'warning you, or suspending or ending your account; and',
            'reporting the matter to the authorities, or giving them information, where the law requires or allows us to.',
          ]}
        />
        <P>
          Where it is reasonable and lawful, we will tell you what we have
          done and why. For serious or urgent cases, such as security
          threats or illegal content, we may act without notice. We do not
          promise to monitor all content on the service.
        </P>
      </Section>

      <Section id="reporting" title="10. Reporting a violation or concern">
        <P>
          To report content, abuse or a breach of this policy, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          . Tell us what happened, where you saw it (a link or a
          description is fine) and how to contact you. We will review
          reports and respond within a reasonable time.
        </P>
      </Section>

      <Section id="changes" title="11. Changes to this policy">
        <P>
          We may update this policy as the service or the law changes. We
          will post the new version here with a new effective date. If a
          change is significant, we will also tell you through the service
          or by email. Continuing to use the service after a change takes
          effect means you accept the updated policy.
        </P>
      </Section>
    </LegalLayout>
  )
}