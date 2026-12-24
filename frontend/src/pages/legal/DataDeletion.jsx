import LegalLayout from '../../components/legal/LegalLayout.jsx'

// Keep in sync with LEGAL_VERSIONS and bump both when the wording changes.
const EFFECTIVE_DATE = '24 December 2026'
const CONTACT_EMAIL = 'moudelai@gmail.com'

// Only publish numbers you can actually meet. Check them against your
// real deletion process and your database backup retention.
const COMPLETION_DAYS = 30
const BACKUP_DAYS = 90

const REQUEST_SUBJECT = 'Moudel AI Account Deletion Request'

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

export default function DataDeletion() {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    REQUEST_SUBJECT,
  )}`

  return (
    <LegalLayout
      title="Account & Data Deletion"
      description="How to delete your Moudel AI account and personal information, and what happens when you do."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="your-right" title="1. You can ask us to delete your data">
        <P>
          You can ask us to delete your Moudel AI account and the
          personal information linked to it at any time. You can also
          withdraw your consent to us using your information. We will
          handle your request in line with applicable law, including
          India’s data protection law as it comes into effect.
        </P>
      </Section>

      <Section id="before-you-ask" title="2. Before you ask">
        <List
          items={[
            'Deletion cannot be undone. Save anything you want to keep, such as notes and the list of papers in your collections, before you send your request.',
            'If you signed up with Google, deleting your Moudel AI account does not delete your Google account. You can remove Moudel AI’s access in your Google Account settings under security and third-party access.',
          ]}
        />
      </Section>

      <Section id="how-to-request" title="3. How to request deletion">
        <P>
          Email{' '}
          <a href={mailto} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          from the email address registered to your account, with the
          subject line “{REQUEST_SUBJECT}”.
        </P>
        <P>
          We may reply to confirm that the request is really from you. We
          will only ask for what we need to do that, and we will not ask
          for identity documents unless there is no other reasonable way
          to protect your account.
        </P>
      </Section>

      <Section id="what-happens" title="4. What happens next">
        <P>
          We will delete your account and personal information within{' '}
          {COMPLETION_DAYS} days of confirming your request, and we will
          email you when it is done. We delete:
        </P>
        <List
          items={[
            'your account and sign-in details;',
            'your profile information and preferences;',
            'your saved papers, collections, notes and tags; and',
            'other personal information linked to your account, unless a reason in section 5 applies.',
          ]}
        />
        <P>
          We also ask the service providers that process your information
          for us, such as our authentication and database provider, to
          delete it.
        </P>
      </Section>

      <Section id="what-we-keep" title="5. What we may keep, and why">
        <P>
          In some cases we keep limited information after deleting your
          account. We keep it only for as long as the reason applies:
        </P>
        <List
          items={[
            'where the law requires us to keep it;',
            'a record that you accepted our Terms and Conditions, and a record of your deletion request, so that we can show that we handled it;',
            'security and fraud-prevention records needed to protect the service and other users; and',
            'information we need to resolve a dispute or to establish or defend a legal claim.',
          ]}
        />
        <P>
          Backups: copies of your information in our backups are not
          removed immediately. They are overwritten on our normal backup
          cycle, which takes up to {BACKUP_DAYS} days. We do not use
          backups to restore your deleted account or for any other
          purpose.
        </P>
      </Section>

      <Section id="not-satisfied" title="6. If you are not satisfied">
        <P>
          If you think we have not handled your request properly, reply to
          our email or write to us again and we will review it. You may
          also have the right to complain to the relevant data protection
          authority.
        </P>
      </Section>

      <Section id="contact" title="7. Contact">
        <P>
          Deletion requests and questions:{' '}
          <a href={mailto} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          . See also our Privacy Policy for how we handle personal
          information.
        </P>
      </Section>
    </LegalLayout>
  )
}