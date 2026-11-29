
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

import { LEGAL_VERSIONS } from '../../config/legalVersions.js'

export default function SignupPage() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSignup(event) {
    event.preventDefault()
    setError('')

    if (!acceptedTerms) {
      setError(
        'Please accept the Terms & Conditions before creating your account.'
      )
      return
    }

    if (loading) return

    setLoading(true)

    try {
      const acceptedAt = new Date().toISOString()

      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              terms_accepted: true,
              terms_version: LEGAL_VERSIONS.terms,
              terms_accepted_at: acceptedAt,
            },
          },
        })

      if (signupError) throw signupError

      const successMessage = data.session
        ? 'Your account has been created successfully. You can now log in.'
        : 'Your account has been created. Please verify your email before logging in.'

      // If Supabase automatically creates a session,
      // clear it locally so the user must log in explicitly.
      if (data.session) {
        const { error: signOutError } =
          await supabase.auth.signOut({
            scope: 'local',
          })

        if (signOutError) {
          console.error(
            'Post-signup sign-out failed:',
            signOutError
          )
        }
      }

      // Redirect to login after successful registration.
      navigate('/login', {
        replace: true,
        state: {
          signupSuccess: successMessage,
        },
      })
    } catch (err) {
      console.error('Signup failed:', err)

      setError(
        err?.message ||
          'Could not create your account. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f2e8] text-[#1c1b19] antialiased">
      {/* Header */}
      <header className="flex h-[68px] items-center justify-between border-b border-[#d9d2bf] px-4 sm:px-8">
        <Link
          to="/"
          aria-label="Moudel AI home"
          className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94]"
        >
          <img
            src="/moudel-favicon.png"
            alt="Moudel AI logo"
            className="h-8 w-8 shrink-0 object-contain"
          />

          <span className="font-serif text-lg tracking-tight text-[#1c1b19]">
            Moudel
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm text-sm text-[#5f5b50] transition-colors duration-150 hover:text-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94]"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>
      </header>

      {/* Main */}
      <section className="mx-auto grid min-h-[calc(100vh-69px)] max-w-[1400px] items-center gap-12 px-4 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_440px] lg:gap-20 lg:px-16">
        {/* Left introduction */}
        <div className="hidden md:block">
          <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3f2b94]">
            Your research, with room to grow
          </p>

          <h1 className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-[-0.035em] text-[#1c1b19] lg:text-6xl">
            Every great idea starts with a question.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#5f5b50]">
            Create a space for your questions, papers, and discoveries. Pick up
            where you left off, whenever inspiration returns.
          </p>

          <div className="mt-12 max-w-md border-t border-[#d9d2bf]">
            {[
              'Keep your research organized by project',
              'Save papers and the ideas they inspire',
              'Build your understanding over time',
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-[#e8e2d1] py-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-[#d9d2bf] text-[#3f2b94]">
                  <Check size={13} aria-hidden="true" />
                </span>

                <p className="text-sm text-[#5f5b50]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[#d9d2bf] pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5f5b50]">
            Moudel Research Journal / Early Development
          </div>
        </div>

        {/* Signup form */}
        <div className="mx-auto w-full max-w-md">
          <div className="mb-9">
            <div className="mb-7 flex h-11 w-11 items-center justify-center border border-[#d9d2bf] bg-[#faf8f3]">
              <BookOpen size={20} className="text-[#3f2b94]" aria-hidden="true" />
            </div>

            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3f2b94]">
              Create your account
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#1c1b19]">
              Begin with a question.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#5f5b50]">
              Set up your account and make space for your next discovery.
            </p>
          </div>

          <form className="space-y-7" onSubmit={handleSignup}>
            {/* Email */}
            <div>
              <label
                htmlFor="signup-email"
                className="mb-2 block text-[13px] font-medium text-[#1c1b19]"
              >
                Email address
              </label>

              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full rounded-none border-0 border-b border-[#d9d2bf] bg-transparent px-0 text-[15px] text-[#1c1b19] outline-none transition-colors duration-150 placeholder:text-[#8a8573] focus:border-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2b94]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="signup-password"
                className="mb-2 block text-[13px] font-medium text-[#1c1b19]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className="h-12 w-full rounded-none border-0 border-b border-[#d9d2bf] bg-transparent px-0 pr-12 text-[15px] text-[#1c1b19] outline-none transition-colors duration-150 placeholder:text-[#8a8573] focus:border-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2b94]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#5f5b50] transition-colors hover:text-[#3f2b94] focus-visible:outline-2 focus-visible:outline-[#3f2b94]"
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#5f5b50]">
                Use at least 8 characters.
              </p>
            </div>

            {/* Legal consent */}
            <div className="border border-[#d9d2bf] bg-[#faf8f3] p-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) =>
                    setAcceptedTerms(event.target.checked)
                  }
                  required
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2b94]"
                />

                <span className="text-sm leading-6 text-[#5f5b50]">
                  I have read and agree to the{' '}
                  <Link
                    to="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#3f2b94] underline decoration-[#3f2b94]/40 underline-offset-4 hover:decoration-[#3f2b94]"
                  >
                    Terms & Conditions
                  </Link>
                  .
                </span>
              </label>

              <p className="mt-3 pl-7 text-xs leading-5 text-[#5f5b50]">
                Please review our{' '}
                <Link
                  to="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3f2b94] underline underline-offset-4 hover:decoration-[#3f2b94]"
                >
                  Privacy Policy
                </Link>
                {' '}to understand how your information is handled.
              </p>

              <div className="mt-3 border-t border-[#e8e2d1] pt-3 pl-7">
                <Link
                  to="/cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#5f5b50] underline underline-offset-4 hover:text-[#3f2b94]"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Error feedback */}
            {error && (
              <p
                role="alert"
                className="border border-[#d9a7a0] bg-[#fff8f5] px-4 py-3 text-sm leading-6 text-[#9b352b]"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !acceptedTerms}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#1c1b19] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating account…' : 'Create account'}

              {!loading && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#d9d2bf]" />

            <span className="text-xs text-[#5f5b50]">
              Already have an account?
            </span>

            <div className="h-px flex-1 bg-[#d9d2bf]" />
          </div>

          <Link
            to="/login"
            className="flex h-12 w-full items-center justify-center rounded-[4px] border border-[#d9d2bf] text-sm font-medium text-[#1c1b19] transition-colors duration-150 hover:border-[#3f2b94] hover:bg-[#faf8f3] hover:text-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94]"
          >
            Log in instead
          </Link>
        </div>
      </section>
    </main>
  )
}
