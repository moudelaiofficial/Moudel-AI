
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CornerDownRight,
  FileText,
  FolderOpen,
  History,
  Link2,
  Menu,
  Pencil,
  Search,
  Tag,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO.jsx'

/* ------------------------------------------------------------------ */
/* Moudel AI — Research Workspace                                      */
/* ------------------------------------------------------------------ */

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]'

const ease = 'transition-colors duration-150 motion-reduce:transition-none'

const primaryBtn = `inline-flex items-center justify-center gap-2 bg-[#142D29] px-6 py-3.5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] ${ease} ${focusRing}`

const textLink = `inline-flex items-center gap-1.5 text-sm font-medium text-[#20342E] underline decoration-[#B8D7C5] decoration-1 underline-offset-[6px] hover:decoration-[#7555D9] ${ease} ${focusRing}`

const navLinkCls = `px-3 py-2 text-[13px] text-[#53645A] hover:bg-[#E8EEE8] hover:text-[#20342E] ${ease} ${focusRing}`

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const navItems = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Workspace', href: '#workspace' },
]

const topics = ['Climate science', 'Medical AI', 'Language models']

const sampleSets = {
  language: {
    note: 'Evidence selection may matter as much as context length.',
    collection: 'Long-context research',
    papers: [
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
        authors: 'Lewis et al.',
        year: '2020',
        relation: 'foundational method',
      },
      {
        title: 'Lost in the Middle: How Language Models Use Long Contexts',
        authors: 'Liu et al.',
        year: '2024',
        relation: 'tests long inputs',
      },
      {
        title: 'Dense Passage Retrieval for Open-Domain Question Answering',
        authors: 'Karpukhin et al.',
        year: '2020',
        relation: 'retrieval component',
      },
      {
        title: 'Longformer: The Long-Document Transformer',
        authors: 'Beltagy, Peters, Cohan',
        year: '2020',
        relation: 'long-document attention',
      },
    ],
  },
  climate: {
    note: 'Compare learned forecasters with physics-based baselines.',
    collection: 'Climate forecasting',
    papers: [
      {
        title: 'Tackling Climate Change with Machine Learning',
        authors: 'Rolnick et al.',
        year: '2022',
        relation: 'broad overview',
      },
      {
        title: 'Deep Learning and Process Understanding for Data-Driven Earth System Science',
        authors: 'Reichstein et al.',
        year: '2019',
        relation: 'hybrid modelling',
      },
      {
        title: 'FourCastNet: A Global Data-Driven High-Resolution Weather Model',
        authors: 'Pathak et al.',
        year: '2022',
        relation: 'learned forecasting',
      },
      {
        title: 'Learning Skillful Medium-Range Global Weather Forecasting',
        authors: 'Lam et al.',
        year: '2023',
        relation: 'medium-range forecasts',
      },
    ],
  },
  medical: {
    note: 'Check how each study was validated against clinicians.',
    collection: 'Clinical AI review',
    papers: [
      {
        title: 'Dermatologist-Level Classification of Skin Cancer with Deep Neural Networks',
        authors: 'Esteva et al.',
        year: '2017',
        relation: 'image classification',
      },
      {
        title: 'Clinically Applicable Deep Learning for Diagnosis and Referral in Retinal Disease',
        authors: 'De Fauw et al.',
        year: '2018',
        relation: 'referral decisions',
      },
      {
        title: 'Development and Validation of a Deep Learning Algorithm for Detection of Diabetic Retinopathy',
        authors: 'Gulshan et al.',
        year: '2016',
        relation: 'screening study',
      },
      {
        title: 'Large Language Models Encode Clinical Knowledge',
        authors: 'Singhal et al.',
        year: '2023',
        relation: 'clinical questions',
      },
    ],
  },
}

function matchTopic(query) {
  const q = query.toLowerCase()

  if (/climate|weather|carbon|earth|emission/.test(q)) return 'climate'
  if (/medic|clinic|health|disease|cancer|diagnos|patient/.test(q))
    return 'medical'
  if (/language|llm|nlp|retriev|transformer|gpt|generation|context/.test(q))
    return 'language'

  return null
}

const slots = [
  { x: 16, y: 18.75, path: 'M160 120 C330 120 340 290 500 290', lx: 33, ly: 31.5 },
  { x: 84, y: 17.2, path: 'M840 110 C670 110 660 290 500 290', lx: 67, ly: 30.5 },
  { x: 14, y: 67.2, path: 'M140 430 C320 430 340 290 500 290', lx: 31, ly: 56 },
  { x: 86, y: 68.75, path: 'M860 440 C680 440 660 290 500 290', lx: 69, ly: 57 },
]

const progression = [
  {
    label: 'Question',
    session: 'Session 1',
    body: (
      <p className="font-serif text-2xl leading-snug text-[#20342E]">
        How does retrieval affect long-context reasoning?
      </p>
    ),
  },
  {
    label: 'Sources',
    session: 'Session 1',
    body: (
      <div>
        <p className="font-serif text-xl leading-snug text-[#20342E]">
          Lost in the Middle: How Language Models Use Long Contexts
        </p>
        <p className="mt-2 text-xs text-[#53645A]">Liu et al. · 2024</p>
      </div>
    ),
  },
  {
    label: 'Notes',
    session: 'Session 2',
    body: (
      <p className="font-serif text-xl leading-snug text-[#7555D9]">
        Evidence selection may matter as much as context length.
      </p>
    ),
  },
  {
    label: 'Next direction',
    session: 'Session 3',
    body: (
      <p className="font-serif text-xl leading-snug text-[#20342E]">
        Compare retrieval-based and long-context approaches.
      </p>
    ),
  },
]

const workspacePapers = [
  {
    n: 1,
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    meta: 'Lewis et al. · 2020',
    summary: 'Grounds generation in retrieved documents rather than model memory alone.',
  },
  {
    n: 2,
    title: 'Lost in the Middle: How Language Models Use Long Contexts',
    meta: 'Liu et al. · 2024',
    summary: 'Shows uneven use of information depending on where it sits in a long input.',
    note: true,
  },
  {
    n: 3,
    title: 'Dense Passage Retrieval for Open-Domain Question Answering',
    meta: 'Karpukhin et al. · 2020',
    summary: 'Learns dense representations for finding relevant passages.',
  },
]

const features = [
  {
    n: '01',
    title: 'Discover relevant research.',
    text: 'Begin with a question in plain language and explore papers related to what you want to understand.',
    detail: (
      <div className="border-b border-[#D7E0D8] pb-3">
        <p className="flex items-center gap-2 text-[11px] font-medium text-[#53645A]">
          <Search size={12} aria-hidden="true" /> Research question
        </p>
        <p className="mt-2 font-serif text-lg text-[#20342E]">
          How does retrieval affect long-context reasoning?
        </p>
      </div>
    ),
  },
  {
    n: '02',
    title: 'Organize papers into collections.',
    text: 'Give each research direction a place of its own. Keep related papers together instead of scattering them across tabs and downloads.',
    detail: (
      <div className="flex items-center gap-3 border border-[#D7E0D8] bg-[#E8EEE8] px-4 py-3">
        <FolderOpen size={16} className="shrink-0 text-[#263C36]" aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#20342E]">
            Long-context research
          </p>
          <p className="text-xs text-[#53645A]">3 sources saved</p>
        </div>
      </div>
    ),
  },
  {
    n: '03',
    title: 'Keep notes connected to sources.',
    text: 'Capture observations as you read. Use notes and tags to keep useful ideas connected to the research behind them.',
    detail: (
      <div>
        <p className="text-sm font-medium text-[#20342E]">
          Lost in the Middle · 2024
        </p>
        <p className="mt-2 border-l-2 border-[#7555D9] pl-3 font-serif text-base text-[#7555D9]">
          Evidence selection may matter as much as context length.
        </p>
        <div className="mt-3 flex gap-1.5">
          <Chip tone="sage">Evaluation</Chip>
          <Chip tone="sage">Retrieval</Chip>
        </div>
      </div>
    ),
  },
  {
    n: '04',
    title: 'Continue where your research left off.',
    text: 'Return to your questions, sources, and earlier thinking without having to reconstruct the entire research trail.',
    detail: (
      <div>
        <p className="flex items-center gap-2 text-[11px] font-medium text-[#53645A]">
          <History size={12} aria-hidden="true" /> Research direction
        </p>
        <p className="mt-2 font-serif text-lg text-[#20342E]">
          Compare retrieval-based and long-context approaches.
        </p>
      </div>
    ),
  },
]

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

function BrandMark({ size = 32 }) {
  return (
    <img
      src="/moudel-favicon.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="shrink-0 object-contain"
      onError={(event) => {
        event.currentTarget.style.display = 'none'
      }}
    />
  )
}

function Brand() {
  return (
    <Link
      to="/"
      aria-label="Moudel AI home"
      className={`inline-flex items-center gap-2 ${focusRing}`}
    >
      <BrandMark />
      <span className="font-serif text-lg tracking-tight text-[#20342E]">
        Moudel
      </span>
    </Link>
  )
}

function Heading({
  as: Tag = 'h2',
  tight = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`m-0! font-serif! font-normal! text-[#20342E]! ${
        tight ? 'tracking-[-0.035em]!' : 'tracking-[-0.015em]!'
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

function Chip({ children, tone = 'violet' }) {
  const tones = {
    violet: 'bg-[#EEE9FC] text-[#6245BD]',
    sage: 'bg-[#E2ECE4] text-[#263C36]',
    plain: 'border border-[#D7E0D8] bg-transparent text-[#53645A]',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[11px] ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

function Cite({ n }) {
  return (
    <span className="mx-0.5 inline-flex min-w-[1.25rem] items-center justify-center bg-[#EEE9FC] px-1 text-[11px] font-medium text-[#6245BD]">
      {n}
    </span>
  )
}

function ThreadRule() {
  return (
    <div className="relative border-t border-[#D7E0D8]" aria-hidden="true">
      <span className="absolute -top-[4px] left-0 size-2 rounded-full bg-[#7555D9]" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKey = (e) => e.key === 'Escape' && setOpen(false)

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D7E0D8] bg-[#F3F5EF]">
      <div className="mx-auto flex h-[68px] w-full max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-8">
        <div className="flex items-center md:flex-1">
          <Brand />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={navLinkCls}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center justify-end gap-4 md:flex md:flex-1">
          <Link to="/login" className={navLinkCls}>
            Log in
          </Link>
          <Link
            to="/signup"
            className={`bg-[#142D29] px-5 py-2.5 text-[13px] font-medium text-[#F3F5EF] hover:bg-[#263C36] ${ease} ${focusRing}`}
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`grid size-10 place-items-center border border-[#D7E0D8] text-[#20342E] hover:bg-[#E2ECE4] md:hidden ${ease} ${focusRing}`}
        >
          {open ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <Menu size={18} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-[#D7E0D8] bg-[#F3F5EF] px-4 pb-5 pt-2 sm:px-8 md:hidden"
        >
          <ul>
            {[...navItems, { label: 'Log in', to: '/login' }].map((item) => (
              <li key={item.label} className="border-b border-[#D7E0D8]">
                {item.to ? (
                  <Link
                    to={item.to}
                    onClick={close}
                    className={`block py-3.5 text-base text-[#20342E] ${focusRing}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={close}
                    className={`block py-3.5 text-base text-[#20342E] ${focusRing}`}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <Link
            to="/signup"
            onClick={close}
            className={`${primaryBtn} mt-5 w-full`}
          >
            Get started
          </Link>
        </nav>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function HeroCluster() {
  const papers = [
    {
      n: 1,
      title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
      meta: 'Lewis et al. · 2020',
    },
    {
      n: 2,
      title: 'Lost in the Middle: How Language Models Use Long Contexts',
      meta: 'Liu et al. · 2024',
    },
    {
      n: 3,
      title: 'Dense Passage Retrieval for Open-Domain Question Answering',
      meta: 'Karpukhin et al. · 2020',
    },
  ]

  return (
    <div className="border border-[#D7E0D8] bg-white p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4 border-b border-[#D7E0D8] pb-4">
        <p className="text-xs font-medium text-[#20342E]">Research question</p>
        <Chip tone="plain">Research example</Chip>
      </div>

      <div className="mt-5 grid gap-8 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10">
        <ol className="relative ml-1.5 space-y-6 border-l border-[#B8D7C5] pl-6">
          {papers.map((paper) => (
            <li key={paper.n} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-2 size-[7px] rounded-full bg-[#7555D9]"
              />
              <p className="font-serif text-lg leading-snug text-[#20342E]">
                {paper.title}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#53645A]">
                <Cite n={paper.n} /> {paper.meta}
              </p>
            </li>
          ))}
        </ol>

        <div className="sm:self-center">
          <p className="font-serif text-lg leading-snug text-[#263C36]">
            Evidence selection may matter as much as context length.
          </p>
          <p className="mt-3 flex items-center gap-1 text-xs text-[#53645A]">
            <CornerDownRight size={12} aria-hidden="true" /> see <Cite n={2} />
          </p>
        </div>
      </div>

      <div className="mt-7 flex items-center gap-2.5 border-t border-[#D7E0D8] pt-5 text-sm text-[#263C36]">
        <FolderOpen size={15} aria-hidden="true" />
        <span className="text-[#53645A]">Collection</span>
        <span className="font-medium text-[#20342E]">
          Long-context research
        </span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="px-4 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-14">
      <div className="mx-auto max-w-[1400px]">
        <ThreadRule />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <Heading
              as="h1"
              tight
              className="max-w-5xl text-[clamp(2.7rem,7.5vw,7rem)]! leading-[1.02]!"
            >
              Turn research questions into connected knowledge.
            </Heading>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#53645A]">
              Discover academic papers, organize your sources, capture
              insights, and build a research trail that grows with every
              question.
            </p>
          </div>

          <aside className="border-l-2 border-[#B8D7C5] pl-5 lg:col-span-3 lg:col-start-10 lg:mt-2">
            <p className="text-xs font-medium text-[#53645A]">
              Start with a question
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-[#20342E]">
              How does retrieval affect long-context reasoning?
            </p>
            <p className="mt-4 text-sm leading-6 text-[#53645A]">
              Follow the connections between questions, papers, and ideas.
            </p>
          </aside>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex flex-col items-start gap-5">
              <Link to="/signup" className={primaryBtn}>
                Get started <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <a href="#product" className={textLink}>
                Explore the research experience
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-8 max-w-sm text-xs leading-5 text-[#53645A]">
              Explore an example of how a research question can connect
              sources, insights, and a collection.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <HeroCluster />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Interactive research map                                            */
/* ------------------------------------------------------------------ */

function TopicButtons({ onPick, active }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs text-[#53645A]">Explore</span>

      {topics.map((topic) => (
        <button
          key={topic}
          type="button"
          onClick={() => onPick(topic)}
          aria-pressed={active === topic}
          className={`border px-3 py-1.5 text-xs ${ease} ${focusRing} ${
            active === topic
              ? 'border-[#7555D9] bg-[#EEE9FC] text-[#6245BD]'
              : 'border-[#D7E0D8] text-[#53645A] hover:border-[#7555D9] hover:bg-[#E8EEE8]'
          }`}
        >
          {topic}
        </button>
      ))}
    </div>
  )
}

const nodePos = 'lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2'

function Constellation() {
  const initial = 'How does retrieval affect long-context reasoning?'
  const [query, setQuery] = useState(initial)
  const [submitted, setSubmitted] = useState(initial)

  const key = useMemo(
    () => (submitted.trim() ? matchTopic(submitted) : null),
    [submitted]
  )

  const set = key ? sampleSets[key] : null
  const activeTopic = topics.includes(submitted) ? submitted : null

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(query.trim())
  }

  function pickTopic(topic) {
    setQuery(topic)
    setSubmitted(topic)
  }

  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="scroll-mt-4 border-y border-[#D7E0D8] bg-[#E8EEE8] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm font-medium text-[#7555D9]">
              Explore connected research
            </p>
            <Heading
              id="product-title"
              className="max-w-2xl text-[clamp(2rem,5vw,3.75rem)]! leading-[1.08]!"
            >
              One question can lead to many discoveries.
            </Heading>
          </div>

          <p className="max-w-xs border-l-2 border-[#7555D9] pl-4 text-xs leading-5 text-[#53645A]">
            Explore sample research connections. The examples below are
            illustrative, not live search results.
          </p>
        </div>

        <div className="relative mt-14 flex flex-col gap-8 lg:mt-16 lg:block lg:h-[640px]">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 640"
            preserveAspectRatio="none"
            fill="none"
          >
            {set &&
              slots.map((slot, i) => (
                <path
                  key={i}
                  d={slot.path}
                  stroke="#B8D7C5"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

            {set && (
              <>
                <path
                  d="M500 290 C500 400 400 440 400 560"
                  stroke="#7555D9"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M400 560 C560 560 640 585 800 585"
                  stroke="#263C36"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            )}
          </svg>

          <div
            className={`${nodePos} z-10 border border-[#D7E0D8] bg-white p-5 lg:left-1/2 lg:top-[45.3%] lg:w-[25rem]`}
          >
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Research preview search"
            >
              <label
                htmlFor="journal-query"
                className="flex items-center gap-2 text-xs font-medium text-[#6245BD]"
              >
                <Search size={13} aria-hidden="true" />
                Your research question
              </label>

              <input
                id="journal-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to understand?"
                autoComplete="off"
                className={`mt-3 w-full rounded-none border-0 border-b border-[#D7E0D8] bg-transparent px-0 py-3 font-serif text-xl text-[#20342E] placeholder:text-[#718077] focus:border-[#7555D9] focus:outline-none ${focusRing}`}
              />

              <button type="submit" className={`${primaryBtn} mt-5 w-full !py-3`}>
                Explore question <ArrowRight size={15} aria-hidden="true" />
              </button>
            </form>

            <div className="mt-4">
              <TopicButtons onPick={pickTopic} active={activeTopic} />
            </div>

            <p
              aria-live="polite"
              className="mt-4 break-words text-xs leading-5 text-[#53645A]"
            >
              {set
                ? `Illustrative sample for “${submitted}”.`
                : submitted
                  ? `No sample for “${submitted}” in this preview.`
                  : 'Enter a question or choose a research topic.'}
            </p>
          </div>

          {set ? (
            <>
              {set.papers.map((paper, i) => {
                const slot = slots[i]

                return (
                  <div
                    key={paper.title}
                    style={{ '--x': `${slot.x}%`, '--y': `${slot.y}%` }}
                    className={`${nodePos} bg-[#E8EEE8] max-lg:ml-2 max-lg:border-l max-lg:border-[#B8D7C5] max-lg:pl-5 lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[15rem] lg:border-t lg:border-[#B8D7C5] lg:pt-3`}
                  >
                    <p className="flex items-center gap-1.5 text-[11px] text-[#6245BD] lg:hidden">
                      <CornerDownRight size={12} aria-hidden="true" />
                      {paper.relation}
                    </p>

                    <p className="font-serif text-base leading-snug text-[#20342E] max-lg:mt-1">
                      {paper.title}
                    </p>

                    <p className="mt-1.5 text-xs text-[#53645A]">
                      {paper.authors} · {paper.year}
                    </p>
                  </div>
                )
              })}

              {set.papers.map((paper, i) => (
                <span
                  key={`label-${paper.title}`}
                  style={{ left: `${slots[i].lx}%`, top: `${slots[i].ly}%` }}
                  className="absolute z-[5] hidden -translate-x-1/2 -translate-y-1/2 bg-[#E8EEE8] px-1.5 text-[11px] text-[#53645A] lg:block"
                >
                  {paper.relation}
                </span>
              ))}

              <span
                style={{ left: '45.5%', top: '67%' }}
                className="absolute z-[5] hidden -translate-x-1/2 -translate-y-1/2 bg-[#E8EEE8] px-1.5 text-[11px] text-[#6245BD] lg:block"
              >
                leads to
              </span>

              <span
                style={{ left: '61%', top: '89.5%' }}
                className="absolute z-[5] hidden -translate-x-1/2 -translate-y-1/2 bg-[#E8EEE8] px-1.5 text-[11px] text-[#263C36] lg:block"
              >
                filed in
              </span>

              <div
                className={`${nodePos} bg-[#E8EEE8] max-lg:ml-2 max-lg:border-l max-lg:border-[#7555D9] max-lg:pl-5 lg:left-[40%] lg:top-[87.5%] lg:w-[17rem]`}
              >
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#53645A]">
                  <Pencil size={12} aria-hidden="true" />
                  Research insight
                </p>
                <p className="mt-1.5 font-serif text-lg leading-snug text-[#6245BD]">
                  {set.note}
                </p>
              </div>

              <div className={`${nodePos} max-lg:ml-2 lg:left-[80%] lg:top-[91.4%]`}>
                <span className="inline-flex items-center gap-2.5 border border-[#B8D7C5] bg-[#E2ECE4] px-3.5 py-2 text-sm text-[#263C36]">
                  <FolderOpen size={15} aria-hidden="true" />
                  <span>
                    <span className="text-[#53645A]">Collection, </span>
                    <span className="font-medium">{set.collection}</span>
                  </span>
                </span>
              </div>
            </>
          ) : (
            <div
              className={`${nodePos} max-w-md border border-dashed border-[#B8D7C5] px-5 py-6 text-center lg:left-1/2 lg:top-[86%] lg:w-[26rem]`}
            >
              <p className="font-serif text-xl text-[#20342E]">
                {submitted
                  ? 'No matching sample in this preview'
                  : 'Your research map starts here'}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#53645A]">
                Choose one of the sample topics above to explore how a
                question can connect papers, an insight, and a collection.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Research timeline                                                   */
/* ------------------------------------------------------------------ */

function Progress() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="scroll-mt-4 border-t border-[#D7E0D8] px-4 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-[#7555D9]">
              Research over time
            </p>
            <Heading
              id="how-title"
              className="text-[clamp(2rem,5vw,3.75rem)]! leading-[1.08]!"
            >
              Let every session build on the last.
            </Heading>
          </div>

          <p className="max-w-md text-[15px] leading-7 text-[#53645A] lg:col-span-4 lg:col-start-9 lg:self-end">
            Research rarely follows a straight line. Questions lead to
            sources, sources lead to observations, and observations open
            up new directions.
          </p>
        </div>

        <ol className="mt-16 lg:grid lg:grid-cols-4 lg:items-start">
          {progression.map((stage, i) => (
            <li
              key={stage.label}
              style={{ '--i': i }}
              className="relative border-t border-[#D7E0D8] pb-10 pt-5 lg:mt-[calc(var(--i)*4.5rem)] lg:border-l lg:pl-6 lg:pr-5 lg:first:border-l-0 lg:first:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-[#7555D9] lg:left-[-5px] lg:first:left-0"
              />

              <p className="flex items-center justify-between gap-3 text-xs font-medium">
                <span className="text-[#6245BD]">
                  {String(i + 1).padStart(2, '0')} — {stage.label}
                </span>
                <span className="text-[#53645A]">{stage.session}</span>
              </p>

              <div className="mt-5">{stage.body}</div>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-xs text-[#53645A]">
          An illustrative example of how a research trail can develop.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Workspace showcase                                                  */
/* ------------------------------------------------------------------ */

function Workspace() {
  const collections = [
    { name: 'Long-context research', active: true },
    { name: 'Climate forecasting' },
    { name: 'Clinical AI review' },
  ]

  return (
    <section
      id="workspace"
      aria-labelledby="workspace-title"
      className="scroll-mt-4 border-y border-[#D7E0D8] bg-[#E8EEE8] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-sm font-medium text-[#7555D9]">
              Inside a research workspace
            </p>
            <Heading
              id="workspace-title"
              className="text-[clamp(2rem,5vw,3.75rem)]! leading-[1.08]!"
            >
              Your sources, notes, and ideas belong together.
            </Heading>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#53645A] lg:col-span-4 lg:col-start-9">
            Keep the material behind a research question organized in one
            place, with room for the thinking that develops around it.
          </p>
        </div>

        <div
          role="group"
          aria-label="Illustrative preview of a Moudel research project"
          className="mt-12 border border-[#D7E0D8] bg-white lg:grid lg:grid-cols-[4.5rem_minmax(0,1fr)_14rem]"
        >
          <ul className="flex overflow-x-auto border-b border-[#D7E0D8] lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
            {collections.map((c) => (
              <li
                key={c.name}
                className={`shrink-0 whitespace-nowrap px-4 py-3 text-xs lg:flex-1 lg:px-0 lg:py-6 lg:text-center lg:[writing-mode:vertical-rl] lg:rotate-180 ${
                  c.active
                    ? 'bg-[#E2ECE4] font-medium text-[#263C36]'
                    : 'text-[#53645A]'
                }`}
              >
                {c.name}
              </li>
            ))}
          </ul>

          <div className="min-w-0 p-5 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#53645A]">
                Research question
              </p>
              <Chip tone="plain">Example workspace</Chip>
            </div>

            <p className="mt-4 font-serif text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.015em] text-[#20342E]">
              How does retrieval affect long-context reasoning?
            </p>

            <p className="mt-12 flex items-center gap-2 text-xs font-medium text-[#53645A]">
              <FileText size={13} aria-hidden="true" />
              Research sources
            </p>

            <ol className="mt-3 border-t border-[#D7E0D8]">
              {workspacePapers.map((paper) => (
                <li
                  key={paper.n}
                  className="grid gap-4 border-b border-[#D7E0D8] py-5 sm:grid-cols-[minmax(0,1fr)_14rem] sm:gap-8"
                >
                  <div className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                    <span className="pt-0.5">
                      <Cite n={paper.n} />
                    </span>

                    <div className="min-w-0">
                      <p className="font-serif text-lg leading-snug text-[#20342E]">
                        {paper.title}
                      </p>
                      <p className="mt-1 text-xs text-[#53645A]">
                        {paper.meta}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#53645A]">
                        {paper.summary}
                      </p>
                    </div>
                  </div>

                  {paper.note && (
                    <div className="border-l-2 border-[#7555D9] pl-4">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#53645A]">
                        <Pencil size={11} aria-hidden="true" />
                        Research note
                      </p>
                      <p className="mt-1.5 font-serif text-base leading-snug text-[#6245BD]">
                        Evidence selection may matter as much as context length.
                      </p>
                      <p className="mt-2 flex items-center gap-1 text-xs text-[#53645A]">
                        <Link2 size={12} aria-hidden="true" />
                        Linked to <Cite n={2} />
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <aside className="border-t border-[#D7E0D8] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:px-6">
            <p className="flex items-center gap-2 text-xs font-medium text-[#53645A]">
              <Tag size={13} aria-hidden="true" />
              Research tags
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <Chip tone="sage">Retrieval</Chip>
              <Chip tone="sage">Evaluation</Chip>
              <Chip tone="sage">Foundations</Chip>
            </div>

            <p className="mt-9 flex items-center gap-2 text-xs font-medium text-[#53645A]">
              <History size={13} aria-hidden="true" />
              Research context
            </p>

            <dl className="mt-3 space-y-2 text-xs text-[#53645A]">
              <div className="flex justify-between gap-3 border-b border-[#D7E0D8] pb-2">
                <dt>Sources</dt>
                <dd className="text-[#20342E]">3</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-[#D7E0D8] pb-2">
                <dt>Notes</dt>
                <dd className="text-[#20342E]">1</dd>
              </div>

              <div className="pt-1">
                <dt>Next direction</dt>
                <dd className="mt-1 font-serif text-sm text-[#20342E]">
                  Compare retrieval-based and long-context approaches.
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <p className="mt-4 text-xs leading-5 text-[#53645A]">
          An illustrative representation of the research workspace.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Features                                                            */
/* ------------------------------------------------------------------ */

function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-4">
            <p className="mb-4 text-sm font-medium text-[#7555D9]">
              A connected way to work
            </p>
            <Heading
              id="features-title"
              className="text-[clamp(2rem,5vw,3.75rem)]! leading-[1.08]!"
            >
              From finding papers to developing ideas.
            </Heading>
          </div>
        </div>

        <ol className="mt-14">
          {features.map((feature, i) => (
            <li
              key={feature.n}
              className={`grid gap-6 border-t border-[#D7E0D8] py-10 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,22rem)] md:gap-10 ${
                i % 2 === 1 ? 'lg:ml-[10%]' : ''
              }`}
            >
              <span className="font-serif text-4xl leading-none text-[#7555D9]">
                {feature.n}
              </span>

              <div className="max-w-xl">
                <Heading
                  as="h3"
                  className="text-[clamp(1.5rem,2.6vw,2.2rem)]! leading-tight!"
                >
                  {feature.title}
                </Heading>

                <p className="mt-3 text-[15px] leading-7 text-[#53645A]">
                  {feature.text}
                </p>
              </div>

              <div className="md:pt-1">{feature.detail}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Closing                                                             */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      className="bg-[#142D29] px-4 py-24 text-[#F3F5EF] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 text-sm font-medium text-[#B8D7C5]">
              Your next question starts somewhere
            </p>

            <Heading
              id="closing-title"
              tight
              className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)]! leading-[1.02]! !text-[#F3F5EF]"
            >
              Give your research ideas room to grow.
            </Heading>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#D1DDD4]">
              Bring your questions, explore the literature, and build
              connections between the ideas that matter.
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <Link
              to="/signup"
              className="inline-flex items-center gap-3 border border-[#B8D7C5] px-5 py-4 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D7C5]"
            >
              Get started
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  const linkCls = `text-xs text-[#53645A] hover:text-[#7555D9] ${ease} ${focusRing}`

  const legalLinks = [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
    { label: 'Cookie Policy', to: '/cookies' },
    { label: 'Data Deletion', to: '/data-deletion' },
    { label: 'Research Disclaimer', to: '/research-disclaimer' },
    { label: 'Acceptable Use', to: '/acceptable-use' },
  ]

  return (
    <footer className="border-t border-[#D7E0D8] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <Brand />
            <p className="max-w-xs text-xs leading-5 text-[#53645A]">
              A research workspace for questions, sources, and ideas that
              grow together.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium text-[#20342E]">
              Explore
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-3"
            >
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className={linkCls}>
                  {item.label}
                </a>
              ))}
              <Link to="/login" className={linkCls}>
                Log in
              </Link>
              <Link to="/signup" className={linkCls}>
                Get started
              </Link>
            </nav>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium text-[#20342E]">
              Legal
            </p>

            <nav
              aria-label="Legal navigation"
              className="flex flex-col gap-3"
            >
              {legalLinks.map((item) => (
                <Link key={item.to} to={item.to} className={linkCls}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#D7E0D8] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#53645A]">
            © {new Date().getFullYear()} Moudel AI. All rights reserved.
          </p>

          <p className="text-xs text-[#53645A]">
            Built for curious minds and persistent research.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function HomePage() {
  useEffect(() => {
    document.documentElement.lang = 'en'
  }, [])

  return (
    <div
      lang="en"
      className="min-h-screen overflow-x-clip bg-[#F3F5EF] text-left font-sans tracking-normal text-[#20342E] antialiased"
    >
      <SEO
        title="Moudel AI — A Connected Research Workspace"
        description="Explore academic research, organize papers into collections, capture insights, and develop connected ideas with Moudel AI."
        path="/"
      />

      <Header />

      <main>
        <Hero />
        <Constellation />
        <Progress />
        <Workspace />
        <Features />
        <Closing />
      </main>

      <Footer />
    </div>
  )
}

export default HomePage
