
import { useState } from 'react'
import {
  Bell,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

export default function WorkspaceHeader() {
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  async function handleLogout() {
    setLoggingOut(true)
    setError('')

    const { error: logoutError } = await supabase.auth.signOut()

    if (logoutError) {
      setError(logoutError.message)
      setLoggingOut(false)
      return
    }

    navigate('/login', { replace: true })
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#D7E0D8] bg-[#F3F5EF] px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((current) => !current)}
            className="p-2 text-[#53645A] transition-colors hover:bg-[#EAF0E9] hover:text-[#20342E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

          <div className="flex items-center gap-2 text-sm">
            <span className="hidden text-[#718077] sm:inline">
              Workspace
            </span>
            <span className="hidden text-[#B8C5BA] sm:inline">/</span>
            <span className="font-medium text-[#20342E]">
              Research desk
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            disabled
            className="p-2 text-[#718077] opacity-50"
          >
            <Bell size={18} strokeWidth={1.7} />
          </button>

          <div
            className="flex h-9 w-9 items-center justify-center bg-[#263C36] text-sm font-medium text-[#F3F5EF]"
            aria-label="User profile"
          >
            M
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="hidden items-center gap-2 border border-[#D7E0D8] px-4 py-2 text-xs font-medium text-[#53645A] transition-colors hover:border-[#B8D7C5] hover:bg-[#EAF0E9] hover:text-[#20342E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9] disabled:cursor-not-allowed disabled:opacity-50 sm:flex"
          >
            <LogOut size={14} />
            {loggingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </header>

      {error && (
        <p
          role="alert"
          className="border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#142D29]/40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 h-full w-full"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative z-10 flex h-full w-[280px] max-w-[85vw] flex-col border-r border-[#D7E0D8] bg-[#F3F5EF] p-6">
            {/* Mobile brand */}
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl tracking-tight text-[#20342E]">
                Moudel <span className="text-[#7555D9]">AI</span>
              </span>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-[#53645A] transition-colors hover:bg-[#EAF0E9] hover:text-[#20342E] focus-visible:outline-2 focus-visible:outline-[#7555D9]"
              >
                <X size={19} />
              </button>
            </div>

            {/* Mobile navigation */}
            <nav
              className="mt-10 space-y-1"
              aria-label="Mobile navigation"
            >
              {[
                ['Overview', '/workspace'],
                ['Discover', '/workspace/discover'],
                ['My Library', '/workspace/library'],
                ['Recent', '/workspace/recent'],
                ['Collections', '/workspace/collections'],
                ['Settings', '/workspace/settings'],
                ['ZERA', '/workspace/zera'],
              ].map(([label, path]) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    navigate(path)
                  }}
                  className="w-full border-l-2 border-transparent px-3 py-3 text-left text-sm text-[#53645A] transition-colors hover:border-[#B8D7C5] hover:bg-[#EAF0E9] hover:text-[#20342E] focus-visible:outline-2 focus-visible:outline-[#7555D9]"
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* Mobile sign out */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-auto flex items-center gap-3 border-t border-[#D7E0D8] pt-5 text-sm text-[#53645A] transition-colors hover:text-[#20342E] disabled:opacity-50"
            >
              <LogOut size={17} />
              {loggingOut ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
