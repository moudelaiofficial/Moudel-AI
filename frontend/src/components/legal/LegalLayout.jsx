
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
    <main className="min-h-screen bg-[#F6F2E8] text-[#1C1B19]">
      <header className="border-b border-[#D9D2BF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
          <Link
            to="/"
            className="font-serif text-2xl tracking-tight text-[#1C1B19] transition-colors hover:text-[#3F2B94]"
          >
            Moudel
          </Link>

          <Link
            to="/"
            className="text-sm text-[#5F5B50] underline-offset-4 transition-colors hover:text-[#3F2B94] hover:underline"
          >
            Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-14 md:px-8 md:py-20">
        <div className="mb-12 border-b border-[#D9D2BF] pb-10 md:mb-14 md:pb-12">
          <p className="mb-5 text-xs font-medium tracking-[0.12em] text-[#3F2B94]">
            Moudel AI / Legal
          </p>

          <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-[#1C1B19] md:text-5xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#5F5B50]">
            {description}
          </p>

          <p className="mt-7 text-xs leading-5 text-[#8A8573]">
            Last updated: {lastUpdated}
          </p>
        </div>

        <article className="legal-content space-y-10">
          {children}
        </article>

        <div className="mt-20 border-t border-[#D9D2BF] pt-9 md:mt-24">
          <h2 className="mb-6 font-serif text-xl tracking-tight text-[#1C1B19]">
            Other legal information
          </h2>

          <nav className="flex flex-wrap gap-x-7 gap-y-4">
            {legalLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm text-[#5F5B50] underline-offset-4 transition-colors hover:text-[#3F2B94] hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="mt-10 text-xs leading-6 text-[#8A8573]">
            © {new Date().getFullYear()} Moudel AI. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  )
}
