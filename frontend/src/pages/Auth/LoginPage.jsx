
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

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
        {/* Editorial side */}
        <div className="hidden md:block">
          <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3f2b94]">
            Your research, right where you left it
          </p>

          <h1 className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-[-0.035em] text-[#1c1b19] lg:text-6xl">
            Return to the questions that matter.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#5f5b50]">
            Your papers, ideas, and research journey belong in one place.
            Pick up where curiosity left off.
          </p>

          <div className="mt-12 max-w-md border-t border-[#d9d2bf]">
            {[
              'Keep your research organized by project.',
              'Return to saved papers and notes.',
              'Keep building your understanding over time.',
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-[#e8e2d1] py-4"
              >
                <span className="font-serif text-sm text-[#3f2b94]">
                  0{index + 1}
                </span>
                <p className="text-sm text-[#5f5b50]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[#d9d2bf] pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5f5b50]">
            Moudel Research Journal / Early Development
          </div>
        </div>

        {/* Login form */}
        <div className="mx-auto w-full max-w-md">
          <div className="mb-9">
            <div className="mb-7 flex h-11 w-11 items-center justify-center border border-[#d9d2bf] bg-[#faf8f3]">
              <BookOpen size={20} className="text-[#3f2b94]" aria-hidden="true" />
            </div>

            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3f2b94]">
              Welcome back
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#1c1b19]">
              Continue your inquiry.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#5f5b50]">
              Log in to return to your research space.
            </p>
          </div>

          <form className="space-y-7" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-[13px] font-medium text-[#1c1b19]"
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
                className="h-12 w-full rounded-none border-0 border-b border-[#d9d2bf] bg-transparent px-0 text-[15px] text-[#1c1b19] outline-none transition-colors duration-150 placeholder:text-[#8a8573] focus:border-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2b94]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-2 block text-[13px] font-medium text-[#1c1b19]"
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
                  className="h-12 w-full rounded-none border-0 border-b border-[#d9d2bf] bg-transparent px-0 pr-12 text-[15px] text-[#1c1b19] outline-none transition-colors duration-150 placeholder:text-[#8a8573] focus:border-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2b94]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#5f5b50] transition-colors hover:text-[#3f2b94] focus-visible:outline-2 focus-visible:outline-[#3f2b94]"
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
                className="border border-[#d9a7a0] bg-[#fff8f5] px-4 py-3 text-sm leading-6 text-[#9b352b]"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#1c1b19] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Logging in…' : 'Log in'}
              {!loading && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[#5f5b50]">
            New to Moudel AI?{' '}
            <Link
              to="/signup"
              className="font-medium text-[#3f2b94] underline decoration-[#3f2b94]/40 underline-offset-4 transition-colors hover:decoration-[#3f2b94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f2b94]"
            >
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
