import { Link } from 'react-router-dom'
import LegalLayout from '../../components/legal/LegalLayout.jsx'
import {
  CONTACT_EMAIL,
  EFFECTIVE_DATE,
} from '../../config/legalDetails.js'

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

export default function ResearchDisclaimer() {
  return (
    <LegalLayout
      title="Research Disclaimer"
      description="The limits of the research information and AI answers on Moudel AI, and how to check them before you rely on them."
    >
      <p className="text-sm text-[#53645A]">
        Effective from {EFFECTIVE_DATE}
      </p>

      <Section id="summary" title="1. In short">
        <P>
          Moudel AI helps you find, organise and think about academic
          research. It does not replace reading the original papers, and
          it does not provide professional advice. Paper details and ZERA
          answers can be wrong or incomplete, so check anything important
          before you rely on it, cite it or act on it.
        </P>
      </Section>

      <Section id="where-it-comes-from" title="2. Where the information comes from">
        <P>
          Paper titles, authors, abstracts, dates, links and similar
          details come from external sources such as OpenAlex and from
          a literature collection we maintain. We do not write or review
          these papers, and a paper appearing on Moudel AI does not mean
          we endorse it, or that it has been peer reviewed or is
          reliable.
        </P>
        <P>
          These sources can contain mistakes, gaps and out-of-date
          information, and they may change or stop being available
          without notice. A paper may have been corrected or retracted
          after the information was collected, and we do not guarantee
          that we show its current status.
        </P>
      </Section>

      <Section id="zera" title="3. ZERA and its limits">
        <P>
          ZERA is an AI research assistant. It answers your questions
          using the abstracts and details of the papers it retrieves, not
          the full text of those papers. Because of this, and because AI
          models make mistakes, ZERA can:
        </P>
        <List
          items={[
            'summarise a paper inaccurately, or miss the methods, limits or caveats described in the full text;',
            'overstate how strong or certain the evidence is;',
            'leave out relevant papers, including newer or non-English research;',
            'link papers or ideas that are not actually related; and',
            'give details such as authors, years or findings that are incomplete or wrong.',
          ]}
        />
        <P>
          Treat ZERA’s answers as a starting point for your own reading,
          not as a finished conclusion, a literature review or a
          substitute for expert judgement.
        </P>
      </Section>

      <Section id="check-before-relying" title="4. Check before you rely on it">
        <List
          items={[
            'Open the original paper and read beyond the abstract, especially the methods and limitations.',
            'Confirm the authors, year, journal and DOI against the publisher’s page.',
            'Check whether the paper has been corrected or retracted.',
            'Look for other studies that agree or disagree, not just the ones shown.',
            'Do not cite ZERA as a source. Cite the original papers.',
          ]}
        />
      </Section>

      <Section id="copyright" title="5. Copyright and licensing">
        <P>
          Seeing a paper’s details on Moudel AI does not mean you may
          copy, share or reuse the full text. Copyright and licensing
          rules still apply, and you must respect the rights of authors,
          publishers and other rights holders. See our{' '}
          <Link to="/acceptable-use" className={linkClass}>
            Acceptable Use Policy
          </Link>
          .
        </P>
      </Section>

      <Section id="third-party-providers" title="6. External providers">
        <P>
          External providers run independently of us. They can change
          their data, availability, policies or terms, and we are not
          responsible for their content or for how long it stays
          available.
        </P>
      </Section>

      <Section id="no-professional-advice" title="7. Not professional advice">
        <P>
          Moudel AI is for research and information only. It does not
          give medical, legal, financial or other professional advice,
          and nothing on it should be used to make decisions about health,
          treatment, legal matters or money. Research about medicine or
          health is shown so that you can study it, not to guide your own
          care. For decisions like these, speak to a qualified
          professional.
        </P>
      </Section>

      <Section id="academic-integrity" title="8. Academic and professional integrity">
        <P>
          You are responsible for how you use what you find here. If you
          use ZERA or Moudel AI in coursework, research or publications,
          follow the rules of your institution, supervisor or publisher
          on AI tools, and cite the original sources.
        </P>
      </Section>

      <Section id="our-responsibility" title="9. Our responsibility">
        <P>
          We take care to provide the service, but we cannot promise that
          the research information or ZERA’s answers are accurate,
          complete or up to date. To the extent the law allows, we are not
          responsible for losses that result from relying on them without
          checking. Our Terms and Conditions set out the limits of our
          responsibility in full, and nothing here limits rights you have
          under the law that cannot be limited.
        </P>
      </Section>

      <Section id="report-a-problem" title="10. Report a problem">
        <P>
          If you find incorrect information or a poor ZERA answer, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{' '}
          with a link or description of what you saw. We use reports to
          improve the service, though we cannot correct third-party
          sources ourselves.
        </P>
      </Section>
    </LegalLayout>
  )
}