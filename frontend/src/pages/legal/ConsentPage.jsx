
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'
import { LEGAL_VERSIONS } from '../../config/legalVersions.js'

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
    <main className="flex min-h-screen items-center justify-center bg-[#F6F2E8] px-5 py-12 text-[#1C1B19]">
      <section className="w-full max-w-xl border border-[#D9D2BF] bg-[#FAF8F3] p-7 sm:p-10">
        <p className="mb-5 text-xs font-medium tracking-[0.12em] text-[#3F2B94]">
          Updated legal agreement
        </p>

        <h1 className="max-w-lg font-serif text-4xl leading-[1.12] tracking-tight text-[#1C1B19] sm:text-5xl">
          A quick review before continuing.
        </h1>

        <p className="mt-6 text-base leading-8 text-[#5F5B50]">
          Our Terms & Conditions have been updated. Please review the latest
          version before returning to your research workspace.
        </p>

        <div className="mt-9 border-y border-[#D9D2BF] py-6">
          <p className="text-sm font-medium text-[#1C1B19]">
            Current Terms version
          </p>
          <p className="mt-2 text-sm leading-6 text-[#5F5B50]">
            {LEGAL_VERSIONS.terms}
          </p>

          <Link
            to="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-[#3F2B94] underline decoration-[#3F2B94]/30 underline-offset-4 transition-colors hover:decoration-[#3F2B94]"
          >
            Read Terms & Conditions
          </Link>

          <p className="mt-5 text-sm leading-7 text-[#5F5B50]">
            You can also review our{' '}
            <Link
              to="/privacy"
              target="_blank"
              className="font-medium text-[#3F2B94] underline decoration-[#3F2B94]/30 underline-offset-4 transition-colors hover:decoration-[#3F2B94]"
            >
              Privacy Policy
            </Link>.
          </p>
        </div>

        <form onSubmit={handleAccept} className="mt-8 space-y-6">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-7 text-[#5F5B50]">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              className="mt-1.5 h-4 w-4 shrink-0 accent-[#3F2B94]"
              required
            />
            <span>
              I have read and agree to the updated Terms & Conditions.
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!accepted || loading}
            className="flex h-12 w-full items-center justify-center bg-[#1C1B19] px-5 text-sm font-medium text-[#FFFDF8] transition-colors hover:bg-[#3F2B94] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Saving acceptance…' : 'Accept and continue'}
          </button>
        </form>
      </section>
    </main>
  )
}
