
import LegalLayout from '../../components/legal/LegalLayout.jsx'

export default function DataDeletion() {
  return (
    <LegalLayout
      title="Account & Data Deletion"
      description="How users can request deletion of their Moudel AI account and associated personal information."
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          1. Your Right to Request Deletion
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          You may request deletion of your Moudel AI account and
          associated personal information, subject to applicable
          legal requirements and permitted retention exceptions.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          2. What Information May Be Affected?
        </h2>
        <ul className="list-disc space-y-3 pl-6 text-base leading-8 text-[#5F5B50] marker:text-[#3F2B94]">
          <li>Account and authentication information.</li>
          <li>Profile information and preferences.</li>
          <li>Saved papers and collections.</li>
          <li>Collection-to-paper associations.</li>
          <li>Research activity associated with your account.</li>
          <li>Other personal information linked to your account.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          3. How to Submit a Request
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Send an account deletion request to:
          <strong className="font-semibold text-[#1C1B19]"> moudelai@gmail.com</strong>
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          Use the email address associated with your account and
          include the subject line "Moudel AI Account Deletion Request".
          We may request reasonable verification to protect your account.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          4. Processing Requests
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          We will review requests, verify the requester where necessary,
          and process them in accordance with applicable law.
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          The time required and the exact deletion process must be
          confirmed against our actual account and database implementation.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          5. Information We May Need to Retain
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Certain information may need to be retained where required
          by law, for legitimate security purposes, to resolve disputes
          or to establish or defend legal claims.
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          Backup retention and deletion timelines must be confirmed
          before publication.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          6. Contact
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Deletion requests:{' '}
          <a
            href="mailto:moudelai@gmail.com"
            className="font-medium text-[#3F2B94] underline decoration-[#3F2B94]/30 underline-offset-4 transition-colors hover:decoration-[#3F2B94]"
          >
            moudelai@gmail.com
          </a>
        </p>
      </section>
    </LegalLayout>
  )
}
