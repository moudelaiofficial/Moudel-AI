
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
    <main className="flex min-h-screen items-center justify-center bg-[#F3F5EF] px-5 py-12 text-[#20342E]">
      <section className="w-full max-w-xl border border-[#D7E0D8] bg-white p-7 sm:p-10">
        <p className="mb-5 text-sm font-medium text-[#7555D9]">
          Updated legal agreement
        </p>

        <h1 className="max-w-lg font-serif text-4xl font-normal leading-[1.12] tracking-tight text-[#20342E] sm:text-5xl">
          A quick review before continuing.
        </h1>

        <p className="mt-6 text-base leading-8 text-[#53645A]">
          Our Terms & Conditions have been updated. Please review the latest
          version before returning to your research workspace.
        </p>

        <div className="mt-9 border-y border-[#D7E0D8] py-6">
          <p className="text-sm font-semibold text-[#20342E]">
            Current Terms version
          </p>

          <p className="mt-2 text-sm leading-6 text-[#53645A]">
            {LEGAL_VERSIONS.terms}
          </p>

          <Link
            to="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-[#7555D9] underline decoration-[#7555D9]/30 underline-offset-4 transition-colors hover:decoration-[#7555D9]"
          >
            Read Terms & Conditions
          </Link>

          <p className="mt-5 text-sm leading-7 text-[#53645A]">
            You can also review our{' '}
            <Link
              to="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#7555D9] underline decoration-[#7555D9]/30 underline-offset-4 transition-colors hover:decoration-[#7555D9]"
            >
              Privacy Policy
            </Link>.
          </p>
        </div>

        <form onSubmit={handleAccept} className="mt-8 space-y-6">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-7 text-[#53645A]">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              className="mt-1.5 h-4 w-4 shrink-0 accent-[#7555D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9]"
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
            className="flex h-12 w-full items-center justify-center bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Saving acceptance…' : 'Accept and continue'}
          </button>
        </form>
      </section>
    </main>
  )
}
