
import { Link } from 'react-router-dom'

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms & Conditions', path: '/terms' },
  { label: 'Cookie Policy', path: '/cookies' },
  { label: 'Data Deletion', path: '/data-deletion' },
  { label: 'Research Disclaimer', path: '/research-disclaimer' },
  { label: 'Acceptable Use', path: '/acceptable-use' },
]

export default function LegalLayout({
  title,
  description,
  lastUpdated = '14 November 2026',
  children,
}) {
  return (
    <main className="min-h-screen bg-[#F3F5EF] font-sans text-[#20342E]">
      <header className="border-b border-[#D7E0D8] bg-[#142D29] text-[#F3F5EF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 md:px-8">
          <Link
            to="/"
            className="font-serif text-2xl tracking-tight text-[#F3F5EF] transition-colors hover:text-[#B8D7C5]"
          >
            Moudel
          </Link>

          <Link
            to="/"
            className="text-sm text-[#D0DBD2] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-14 md:px-8 md:py-20">
        <div className="mb-10 border-b border-[#D7E0D8] pb-9 sm:mb-12 sm:pb-11 md:mb-14 md:pb-12">
          <p className="mb-5 text-sm font-medium text-[#7555D9]">
            Moudel AI / Legal
          </p>

          <h1 className="max-w-3xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-[#20342E] sm:text-5xl md:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#53645A]">
            {description}
          </p>

          <p className="mt-7 text-xs leading-5 text-[#718077]">
            Last updated: {lastUpdated}
          </p>
        </div>

        <article className="legal-content space-y-10">
          {children}
        </article>

        <footer className="mt-16 border-t border-[#D7E0D8] pt-9 sm:mt-20 md:mt-24">
          <h2 className="mb-6 font-serif text-xl font-normal tracking-tight text-[#20342E]">
            Other legal information
          </h2>

          <nav
            aria-label="Legal information"
            className="flex flex-wrap gap-x-7 gap-y-4"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm text-[#53645A] underline-offset-4 transition-colors hover:text-[#7555D9] hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#D7E0D8] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-6 text-[#718077]">
              © {new Date().getFullYear()} Moudel AI. All rights reserved.
            </p>

            <Link
              to="/"
              className="text-xs font-medium text-[#53645A] transition-colors hover:text-[#7555D9]"
            >
              Return to Moudel
            </Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
