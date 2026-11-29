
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

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]'

const transition =
  'transition-colors duration-150 motion-reduce:transition-none'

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
    <main className="min-h-screen bg-[#F3F5EF] text-[#20342E] antialiased">
      {/* Header */}
      <header className="flex h-[68px] items-center justify-between border-b border-[#D7E0D8] px-4 sm:px-8">
        <Link
          to="/"
          aria-label="Moudel AI home"
          className={`inline-flex items-center gap-2.5 ${focusRing}`}
        >
          <img
            src="/moudel-favicon.png"
            alt=""
            aria-hidden="true"
            className="h-8 w-8 shrink-0 object-contain"
          />

          <span className="font-serif text-lg tracking-tight text-[#20342E]">
            Moudel
          </span>
        </Link>

        <Link
          to="/"
          className={`inline-flex items-center gap-2 text-sm text-[#53645A] hover:text-[#7555D9] ${transition} ${focusRing}`}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>
      </header>

      {/* Main */}
      <section className="mx-auto grid min-h-[calc(100vh-69px)] max-w-[1400px] items-center gap-12 px-4 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_440px] lg:gap-20 lg:px-16">
        {/* Left introduction */}
        <div className="hidden md:block">
          <p className="mb-6 text-sm font-medium text-[#7555D9]">
            A space for your research
          </p>

          <h1 className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-[-0.035em] text-[#20342E] lg:text-6xl">
            Every great idea starts with a question.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#53645A]">
            Create a space for your questions, papers, and discoveries.
            Bring your research together and give your ideas room to grow.
          </p>

          <div className="mt-12 max-w-md border-t border-[#D7E0D8]">
            {[
              'Keep your research organized by project',
              'Save papers and the ideas they inspire',
              'Build your understanding over time',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-[#D7E0D8] py-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-[#B8D7C5] bg-[#E2ECE4] text-[#263C36]">
                  <Check size={13} aria-hidden="true" />
                </span>

                <p className="text-sm text-[#53645A]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[#D7E0D8] pt-4 text-xs text-[#53645A]">
            A workspace for persistent research.
          </div>
        </div>

        {/* Signup form */}
        <div className="mx-auto w-full max-w-md">
          <div className="mb-9">
            <div className="mb-7 flex h-11 w-11 items-center justify-center border border-[#D7E0D8] bg-[#E8EEE8]">
              <BookOpen
                size={20}
                className="text-[#263C36]"
                aria-hidden="true"
              />
            </div>

            <p className="mb-3 text-sm font-medium text-[#7555D9]">
              Create your account
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#20342E]">
              Begin with a question.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#53645A]">
              Set up your account and make space for your next discovery.
            </p>
          </div>

          <form className="space-y-7" onSubmit={handleSignup}>
            {/* Email */}
            <div>
              <label
                htmlFor="signup-email"
                className="mb-2 block text-[13px] font-medium text-[#20342E]"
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
                className={`h-12 w-full rounded-none border-0 border-b border-[#D7E0D8] bg-transparent px-0 text-[15px] text-[#20342E] outline-none placeholder:text-[#718077] focus:border-[#7555D9] ${transition} ${focusRing}`}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="signup-password"
                className="mb-2 block text-[13px] font-medium text-[#20342E]"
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
                  className={`h-12 w-full rounded-none border-0 border-b border-[#D7E0D8] bg-transparent px-0 pr-12 text-[15px] text-[#20342E] outline-none placeholder:text-[#718077] focus:border-[#7555D9] ${transition} ${focusRing}`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  aria-pressed={showPassword}
                  className={`absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#53645A] hover:text-[#7555D9] ${transition} ${focusRing}`}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#53645A]">
                Use at least 8 characters.
              </p>
            </div>

            {/* Legal consent */}
            <div className="border border-[#D7E0D8] bg-white p-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) =>
                    setAcceptedTerms(event.target.checked)
                  }
                  required
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#263C36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9]"
                />

                <span className="text-sm leading-6 text-[#53645A]">
                  I have read and agree to the{' '}
                  <Link
                    to="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#7555D9] underline decoration-[#7555D9]/40 underline-offset-4 hover:decoration-[#7555D9]"
                  >
                    Terms & Conditions
                  </Link>
                  .
                </span>
              </label>

              <p className="mt-3 border-t border-[#D7E0D8] pt-3 pl-7 text-xs leading-5 text-[#53645A]">
                Please review our{' '}
                <Link
                  to="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7555D9] underline underline-offset-4 hover:decoration-[#7555D9]"
                >
                  Privacy Policy
                </Link>
                {' '}to understand how your information is handled.
              </p>

              <div className="mt-3 border-t border-[#D7E0D8] pt-3 pl-7">
                <Link
                  to="/cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#53645A] underline underline-offset-4 hover:text-[#7555D9]"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Error feedback */}
            {error && (
              <p
                role="alert"
                className="border border-[#D7B6AE] bg-[#F8EDE9] px-4 py-3 text-sm leading-6 text-[#913F32]"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !acceptedTerms}
              className={`flex h-12 w-full items-center justify-center gap-2 bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] ${transition} ${focusRing} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {loading ? 'Creating account…' : 'Create account'}

              {!loading && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#D7E0D8]" />

            <span className="text-xs text-[#53645A]">
              Already have an account?
            </span>

            <div className="h-px flex-1 bg-[#D7E0D8]" />
          </div>

          <Link
            to="/login"
            className={`flex h-12 w-full items-center justify-center border border-[#D7E0D8] text-sm font-medium text-[#20342E] hover:border-[#7555D9] hover:bg-white hover:text-[#7555D9] ${transition} ${focusRing}`}
          >
            Log in instead
          </Link>
        </div>
      </section>
    </main>
  )
}
