import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'
import { LEGAL_VERSIONS } from '../../config/legalVersions.js'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]'

const transition =
  'transition-colors duration-150 motion-reduce:transition-none'

const inlineLink =
  `font-medium text-[#20342E] underline decoration-[#B8D7C5] underline-offset-4 hover:decoration-[#7555D9] ${transition} ${focusRing}`

export default function ConsentPage() {
  const [accepted, setAccepted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleAccept(event) {
    event.preventDefault()
    if (!accepted || loading) return

    setLoading(true)
    setError('')

    try {
      const { error: consentError } = await supabase.rpc(
        'accept_current_terms',
      )

      if (consentError) throw consentError

      navigate('/workspace', { replace: true })
    } catch (err) {
      setError(err?.message || 'Unable to record your acceptance. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F3F5EF] text-left font-sans text-[#20342E] antialiased">
      <header className="border-b border-[#D7E0D8]">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center px-4 sm:px-8">
          <Link
            to="/"
            aria-label="Moudel AI home"
            className={`inline-flex items-center gap-2 ${focusRing}`}
          >
            <img
              src="/moudel-favicon.png"
              width={32}
              height={32}
              alt=""
              aria-hidden="true"
              className="shrink-0 object-contain"
            />
            <span className="font-serif text-lg tracking-tight text-[#20342E]">
              Moudel
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div className="max-w-xl">
          <h1 className="m-0 font-serif text-[clamp(2.25rem,5vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#20342E]">
            Accept the Terms and Conditions
          </h1>

          <p className="mt-4 text-[15px] leading-7 text-[#53645A]">
            Before you continue to your workspace, please read the Terms
            and Conditions and confirm that you agree to them.
          </p>

          <dl className="mt-10 border-t border-[#D7E0D8]">
            <div className="flex items-baseline justify-between gap-6 border-b border-[#D7E0D8] py-4">
              <dt className="text-sm text-[#53645A]">Terms version</dt>
              <dd className="m-0 text-sm text-[#20342E]">
                {LEGAL_VERSIONS.terms}
              </dd>
            </div>

            <div className="flex items-baseline justify-between gap-6 border-b border-[#D7E0D8] py-4">
              <dt className="text-sm text-[#53645A]">Read the full text</dt>
              <dd className="m-0 text-sm">
                <Link
                  to="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLink}
                >
                  Terms and Conditions
                </Link>
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-6 text-[#53645A]">
            Our{' '}
            <Link
              to="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              Privacy Policy
            </Link>{' '}
            explains what personal information we collect and how we use it.
          </p>

          <form onSubmit={handleAccept} className="mt-10 space-y-6">
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#20342E]">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(event) => setAccepted(event.target.checked)}
                className={`mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#263C36] ${focusRing}`}
                required
              />

              <span>I have read and agree to the Terms and Conditions.</span>
            </label>

            {error && (
              <p
                role="alert"
                className="border-l-2 border-[#913F32] bg-[#F8EDE9] px-4 py-3 text-sm leading-6 text-[#913F32]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!accepted || loading}
              className={`flex h-12 w-full items-center justify-center bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-56 ${transition} ${focusRing}`}
            >
              {loading ? 'Saving…' : 'Accept and continue'}
            </button>
          </form>

          <p className="mt-10 border-t border-[#D7E0D8] pt-5 text-sm leading-6 text-[#53645A]">
            If you do not agree, you will not be able to use the
            workspace. You can ask us to delete your account and data on
            the{' '}
            <Link to="/data-deletion" className={inlineLink}>
              Data Deletion
            </Link>{' '}
            page.
          </p>
        </div>
      </main>
    </div>
  )
}