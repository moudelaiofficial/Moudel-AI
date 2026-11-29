
import LegalLayout from '../../components/legal/LegalLayout.jsx'

export default function ResearchDisclaimer() {
  return (
    <LegalLayout
      title="Research Disclaimer"
      description="Important information about research metadata, academic sources, automated outputs and independent verification."
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          1. Research Information
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Moudel AI provides research discovery and organisation tools.
          Information displayed on the platform may originate from
          external academic databases and research providers.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          2. Accuracy and Completeness
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          We do not guarantee that research metadata, publication
          information, abstracts, links or other displayed information
          is accurate, complete or up to date.
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          Users should verify important information against the
          original publication or authoritative source.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          3. Copyright and Licensing
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Research metadata being accessible through Moudel AI does
          not mean that the associated full-text publication is
          available for unrestricted use.
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          Copyright, licensing and reuse restrictions may apply.
          Users must respect the rights of authors, publishers and
          other rights holders.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          4. External Research Providers
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Moudel AI may retrieve research information from services
          such as OpenAlex. External providers operate independently
          and may change their data, availability, policies or terms.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          5. Automated and AI-Assisted Outputs
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Where automated or AI-assisted research features are made
          available, their outputs may contain errors, omissions or
          misleading interpretations.
        </p>
        <p className="text-base leading-8 text-[#5F5B50]">
          Such outputs should be treated as assistance rather than
          authoritative academic conclusions. Always consult the
          original sources and apply independent judgement.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          6. No Professional Advice
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Information provided through Moudel AI is for research
          and informational purposes. It is not a substitute for
          professional, legal, medical or other specialist advice.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl leading-snug tracking-tight text-[#1C1B19]">
          7. Contact
        </h2>
        <p className="text-base leading-8 text-[#5F5B50]">
          Contact:{' '}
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
