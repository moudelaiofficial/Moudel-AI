
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]'

const transition =
  'transition-colors duration-150 motion-reduce:transition-none'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (loginError) throw loginError

      navigate('/workspace', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to log in. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#F3F5EF] text-[#20342E] antialiased">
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

      <section className="mx-auto grid min-h-[calc(100vh-69px)] max-w-[1400px] items-center gap-12 px-4 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_440px] lg:gap-20 lg:px-16">
        {/* Editorial introduction */}
        <div className="hidden md:block">
          <p className="mb-6 text-sm font-medium text-[#7555D9]">
            Your research, in one place
          </p>

          <h1 className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-[-0.035em] text-[#20342E] lg:text-6xl">
            Return to the questions that matter.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#53645A]">
            Your research is a journey of questions, discoveries, and
            connections. Pick up where you left off.
          </p>

          <div className="mt-12 max-w-md border-t border-[#D7E0D8]">
            {[
              'Keep your research organized by project.',
              'Return to saved papers and notes.',
              'Build on the ideas you have already explored.',
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-[#D7E0D8] py-4"
              >
                <span className="font-serif text-sm text-[#7555D9]">
                  0{index + 1}
                </span>
                <p className="text-sm text-[#53645A]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[#D7E0D8] pt-4 text-xs text-[#53645A]">
            A workspace for persistent research.
          </div>
        </div>

        {/* Login form */}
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
              Welcome back
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#20342E]">
              Continue your research.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#53645A]">
              Log in to return to your research space.
            </p>
          </div>

          <form className="space-y-7" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-[13px] font-medium text-[#20342E]"
              >
                Email address
              </label>

              <input
                id="login-email"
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
                htmlFor="login-password"
                className="mb-2 block text-[13px] font-medium text-[#20342E]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className={`h-12 w-full rounded-none border-0 border-b border-[#D7E0D8] bg-transparent px-0 pr-12 text-[15px] text-[#20342E] outline-none placeholder:text-[#718077] focus:border-[#7555D9] ${transition} ${focusRing}`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className={`absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#53645A] hover:text-[#7555D9] ${transition} ${focusRing}`}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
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
              disabled={loading}
              className={`flex h-12 w-full items-center justify-center gap-2 bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] ${transition} ${focusRing} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {loading ? 'Logging in…' : 'Log in'}
              {!loading && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[#53645A]">
            New to Moudel AI?{' '}
            <Link
              to="/signup"
              className={`font-medium text-[#7555D9] underline decoration-[#7555D9]/40 underline-offset-4 hover:decoration-[#7555D9] ${transition} ${focusRing}`}
            >
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
