import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]'

const transition =
  'transition-colors duration-150 motion-reduce:transition-none'

const fieldClass =
  `h-12 w-full rounded-none border-0 border-b border-[#B8C8BC] bg-transparent px-0 text-[15px] text-[#20342E] placeholder:text-[#718077] hover:border-[#263C36] focus:border-[#7555D9] ${transition} ${focusRing}`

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
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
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

  async function handleGoogleLogin() {
    if (loading) return

    setError('')
    setLoading(true)

    try {
      const { error: oauthError } =
        await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: `${window.location.origin}/workspace`,
            queryParams: {
              prompt: 'select_account',
            },
          },
        })

      if (oauthError) throw oauthError
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to continue with Google. Please try again.',
      )
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F3F5EF] text-left font-sans text-[#20342E] antialiased">
      <header className="border-b border-[#D7E0D8]">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-4 sm:px-8">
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

          <Link
            to="/"
            className={`px-3 py-2 text-[13px] text-[#53645A] hover:text-[#20342E] ${transition} ${focusRing}`}
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1400px] lg:grid-cols-12">
        <section className="px-4 py-14 sm:px-8 sm:py-20 lg:col-span-6 lg:py-28 xl:col-span-5">
          <div className="max-w-md">
            <h1 className="m-0 font-serif text-[clamp(2.25rem,5vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#20342E]">
              Log in
            </h1>

            <p className="mt-4 text-[15px] leading-7 text-[#53645A]">
              Pick up your research where you left it.
            </p>

            <form className="mt-10 space-y-6" onSubmit={handleLogin}>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className={`flex h-12 w-full items-center justify-center gap-3 border border-[#B8C8BC] bg-white px-5 text-sm font-medium text-[#20342E] hover:border-[#263C36] ${transition} ${focusRing} disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.98 6.19c4.65-4.29 6.78-10.61 6.78-17.84Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.47 0 11.92-2.13 15.9-5.61l-7.98-6.19c-2.15 1.45-4.9 2.3-7.92 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                  />
                </svg>
                Continue with Google
              </button>

              <p className="text-sm text-[#53645A]">
                Or use your email and password.
              </p>

              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[13px] font-medium text-[#20342E]"
                >
                  Email
                </label>

                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="login-password"
                    className="block text-[13px] font-medium text-[#20342E]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-pressed={showPassword}
                    aria-controls="login-password"
                    className={`text-[13px] text-[#53645A] underline decoration-[#B8D7C5] underline-offset-4 hover:decoration-[#7555D9] ${transition} ${focusRing}`}
                  >
                    {showPassword ? 'Hide password' : 'Show password'}
                  </button>
                </div>

                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Your password"
                  className={fieldClass}
                />
              </div>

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
                disabled={loading}
                className={`flex h-12 w-full items-center justify-center bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] ${transition} ${focusRing} disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {loading ? 'Logging in…' : 'Log in'}
              </button>
            </form>

            <p className="mt-8 text-sm text-[#53645A]">
              No account yet?{' '}
              <Link
                to="/signup"
                className={`font-medium text-[#20342E] underline decoration-[#B8D7C5] underline-offset-[6px] hover:decoration-[#7555D9] ${transition} ${focusRing}`}
              >
                Create a research workspace
              </Link>
            </p>
          </div>
        </section>

        <aside
          aria-label="Example of a saved research trail"
          className="hidden border-l border-[#D7E0D8] bg-[#E8EEE8] px-10 py-28 lg:col-span-6 lg:block xl:col-span-7 xl:px-20"
        >
          <div className="max-w-xl">
            <p className="text-xs text-[#53645A]">
              Illustrative example of a saved trail
            </p>

            <p className="mt-6 font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-[#20342E]">
              How does retrieval affect long-context reasoning?
            </p>

            <div className="mt-10 border-t border-[#D7E0D8] pt-5">
              <p className="font-serif text-lg leading-snug text-[#20342E]">
                Lost in the Middle: How Language Models Use Long Contexts
              </p>
              <p className="mt-1 text-xs text-[#53645A]">Liu et al., 2024</p>

              <p className="mt-5 border-l-2 border-[#7555D9] pl-4 font-serif text-base leading-snug text-[#6245BD]">
                Evidence selection may matter as much as context length.
              </p>
            </div>

            <p className="mt-10 text-sm leading-6 text-[#53645A]">
              Your questions, sources and notes stay linked, so the
              reasoning is still there when you log back in.
            </p>
          </div>
        </aside>
      </main>
    </div>
  )
}