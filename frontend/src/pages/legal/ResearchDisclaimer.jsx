
import LegalLayout from '../../components/legal/LegalLayout.jsx'

const headingClass =
  'font-serif text-2xl font-normal leading-snug tracking-tight text-[#20342E]'

const paragraphClass =
  'text-base leading-8 text-[#53645A]'

export default function ResearchDisclaimer() {
  return (
    <LegalLayout
      title="Research Disclaimer"
      description="Important information about research metadata, academic sources, automated outputs and independent verification."
    >
      <section className="space-y-4">
        <h2 className={headingClass}>1. Research Information</h2>
        <p className={paragraphClass}>
          Moudel AI provides research discovery and organisation tools.
          Information displayed on the platform may originate from
          external academic databases and research providers.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>2. Accuracy and Completeness</h2>
        <p className={paragraphClass}>
          We do not guarantee that research metadata, publication
          information, abstracts, links or other displayed information
          is accurate, complete or up to date.
        </p>
        <p className={paragraphClass}>
          Users should verify important information against the
          original publication or authoritative source.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>3. Copyright and Licensing</h2>
        <p className={paragraphClass}>
          Research metadata being accessible through Moudel AI does
          not mean that the associated full-text publication is
          available for unrestricted use.
        </p>
        <p className={paragraphClass}>
          Copyright, licensing and reuse restrictions may apply.
          Users must respect the rights of authors, publishers and
          other rights holders.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>4. External Research Providers</h2>
        <p className={paragraphClass}>
          Moudel AI may retrieve research information from services
          such as OpenAlex. External providers operate independently
          and may change their data, availability, policies or terms.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>
          5. Automated and AI-Assisted Outputs
        </h2>
        <p className={paragraphClass}>
          Where automated or AI-assisted research features are made
          available, their outputs may contain errors, omissions or
          misleading interpretations.
        </p>
        <p className={paragraphClass}>
          Such outputs should be treated as assistance rather than
          authoritative academic conclusions. Always consult the
          original sources and apply independent judgement.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>6. No Professional Advice</h2>
        <p className={paragraphClass}>
          Information provided through Moudel AI is for research
          and informational purposes. It is not a substitute for
          professional, legal, medical or other specialist advice.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={headingClass}>7. Contact</h2>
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
