
import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  ChevronDown,
  Compass,
  FileText,
  FolderOpen,
  History,
  Library,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

const navigation = [
  { label: 'Overview', icon: BookOpen },
  { label: 'Discover', icon: Compass },
  { label: 'My library', icon: Library },
  { label: 'Recent', icon: History },
]

export default function WorkspacePage() {
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')
  const [activeNav, setActiveNav] = useState('Overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [showCollectionModal, setShowCollectionModal] = useState(false)
  const [collectionName, setCollectionName] = useState('')
  const [collections, setCollections] = useState([])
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

  function handleCreateCollection(event) {
    event.preventDefault()

    const name = collectionName.trim()
    if (!name) return

    setCollections((current) => [
      ...current,
      { id: crypto.randomUUID(), name },
    ])

    setCollectionName('')
    setShowCollectionModal(false)
  }

  return (
    <div className="min-h-screen bg-[#F3F5EF] text-[#20342E]">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[250px] shrink-0 border-r border-[#D7E0D8] bg-[#142D29] px-5 py-6 text-[#F3F5EF] md:flex md:flex-col">
          <div className="flex items-center gap-2.5 px-2">
            <div className="flex h-9 w-9 items-center justify-center bg-[#263C36] font-serif text-xl text-[#B8D7C5]">
              m
            </div>
            <span className="font-serif text-xl">
              Moudel <span className="text-[#B8D7C5]">AI</span>
            </span>
          </div>

          <div className="mt-12">
            <p className="mb-4 px-3 text-xs font-medium text-[#B8D7C5]">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map(({ label, icon: Icon }) => {
                const active = activeNav === label

                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveNav(label)}
                    className={`flex w-full items-center gap-3 border-l-2 px-3 py-3 text-left text-sm transition-colors ${
                      active
                        ? 'border-[#B8D7C5] bg-[#263C36] font-medium text-[#F3F5EF]'
                        : 'border-transparent text-[#C0CEC5] hover:bg-[#263C36] hover:text-white'
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    {label}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="mt-10 border-t border-[#40544C] pt-6">
            <div className="flex items-center justify-between px-3">
              <p className="text-xs font-medium text-[#B8D7C5]">
                Collections
              </p>

              <button
                type="button"
                onClick={() => setShowCollectionModal(true)}
                className="p-1 text-[#C0CEC5] transition hover:bg-[#263C36] hover:text-white"
                aria-label="Create collection"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-1">
              {collections.length > 0 ? (
                collections.map((collection) => (
                  <button
                    key={collection.id}
                    type="button"
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-[#C0CEC5] transition-colors hover:bg-[#263C36] hover:text-white"
                  >
                    <FolderOpen size={16} />
                    <span className="truncate">{collection.name}</span>
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-xs leading-5 text-[#A9BBB0]">
                  Your research collections will appear here.
                </p>
              )}

              <button
                type="button"
                onClick={() => setShowCollectionModal(true)}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-[#C0CEC5] transition-colors hover:bg-[#263C36] hover:text-white"
              >
                <Plus size={16} />
                New collection
              </button>
            </div>
          </div>

          <div className="mt-auto border-t border-[#40544C] pt-5">
            <button
              type="button"
              className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-[#C0CEC5] transition-colors hover:bg-[#263C36] hover:text-white"
            >
              <Settings size={17} />
              Settings
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-1 flex w-full items-center gap-3 px-3 py-2.5 text-sm text-[#C0CEC5] transition-colors hover:bg-[#263C36] hover:text-white disabled:opacity-50"
            >
              <LogOut size={17} />
              {loggingOut ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="min-w-0 flex-1">

          {/* TOP BAR */}
          <header className="flex h-[72px] items-center justify-between border-b border-[#D7E0D8] bg-[#F3F5EF] px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2 md:hidden">
              <div className="flex h-8 w-8 items-center justify-center bg-[#142D29] font-serif text-[#B8D7C5]">
                m
              </div>
              <span className="font-serif text-lg text-[#20342E]">
                Moudel <span className="text-[#7555D9]">AI</span>
              </span>
            </div>

            <div className="hidden items-center gap-2 text-sm text-[#718077] md:flex">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-[#20342E]">{activeNav}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-[#53645A] sm:block">
                Research space
              </span>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 border border-[#D7E0D8] px-3 py-2 text-xs text-[#20342E] transition-colors hover:bg-[#EAF0E9] disabled:opacity-50 md:hidden"
              >
                <LogOut size={14} />
                Sign out
              </button>
              <div className="flex h-9 w-9 items-center justify-center bg-[#263C36] text-sm font-medium text-[#F3F5EF]">
                M
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">

            {/* WELCOME */}
            <section>
              <div className="flex items-center gap-2 text-sm font-medium text-[#53645A]">
                <Sparkles size={15} className="text-[#7555D9]" />
                Your research desk
              </div>

              <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.12] tracking-tight text-[#20342E] sm:text-5xl lg:text-[56px]">
                Ideas begin with
                <span className="text-[#7555D9]"> a question.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#53645A]">
                Explore research, organize your discoveries, and bring your
                ideas together in one thoughtful workspace.
              </p>
            </section>

            {/* SEARCH */}
            <section className="mt-10 max-w-[780px]">
              <form
                onSubmit={(event) => event.preventDefault()}
                className="group flex items-center gap-3 border border-[#D7E0D8] bg-white px-4 py-4 transition-colors focus-within:border-[#7555D9] sm:px-5"
              >
                <Search size={19} className="shrink-0 text-[#718077]" />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="What are you researching today?"
                  className="min-w-0 flex-1 bg-transparent text-sm text-[#20342E] outline-none placeholder:text-[#89968C]"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[#718077] hover:text-[#20342E]"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}

                <button
                  type="submit"
                  className="flex shrink-0 items-center gap-2 bg-[#142D29] px-4 py-2.5 text-xs font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36]"
                >
                  Search
                  <ArrowRight size={14} />
                </button>
              </form>

              <p className="mt-3 text-xs text-[#718077]">
                Search across research papers, topics, and questions.
                <span className="ml-1 text-[#7555D9]">Discovery coming soon.</span>
              </p>
            </section>

            {/* QUICK STATS */}
            <section className="mt-14 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Saved papers', value: '0', icon: Bookmark },
                { label: 'Collections', value: collections.length, icon: FolderOpen },
                { label: 'Research activity', value: '0', icon: Activity },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="border border-[#D7E0D8] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#53645A]">{label}</p>
                    <Icon size={17} className="text-[#7555D9]" strokeWidth={1.7} />
                  </div>
                  <p className="mt-5 font-serif text-3xl text-[#20342E]">
                    {value}
                  </p>
                </div>
              ))}
            </section>

            {/* LOWER DASHBOARD */}
            <section className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">

              {/* RECENT ACTIVITY */}
              <div>
                <div className="flex items-center justify-between border-b border-[#D7E0D8] pb-4">
                  <div>
                    <p className="text-sm font-medium text-[#53645A]">
                      Your research
                    </p>
                    <h2 className="mt-2 font-serif text-2xl text-[#20342E]">
                      Pick up where you left off.
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveNav('Recent')}
                    className="hidden items-center gap-1 text-xs font-medium text-[#7555D9] transition-colors hover:text-[#5C40AD] sm:flex"
                  >
                    View all <ArrowUpRight size={14} />
                  </button>
                </div>

                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#EAF0E9]">
                    <FileText size={21} className="text-[#53645A]" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-[#20342E]">
                    Nothing here just yet.
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#53645A]">
                    Papers you explore and save will find their place here.
                    Your research journey starts with the first discovery.
                  </p>
                </div>
              </div>

              {/* COLLECTIONS */}
              <div>
                <div className="flex items-center justify-between border-b border-[#D7E0D8] pb-4">
                  <div>
                    <p className="text-sm font-medium text-[#53645A]">
                      Organize your work
                    </p>
                    <h2 className="mt-2 font-serif text-2xl text-[#20342E]">
                      Collections
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCollectionModal(true)}
                    className="flex h-8 w-8 items-center justify-center border border-[#D7E0D8] text-[#53645A] transition-colors hover:bg-[#EAF0E9] hover:text-[#20342E]"
                    aria-label="Create collection"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="py-8">
                  {collections.length > 0 ? (
                    <div className="space-y-2">
                      {collections.map((collection) => (
                        <div
                          key={collection.id}
                          className="flex items-center gap-3 border border-[#D7E0D8] bg-white p-4"
                        >
                          <FolderOpen size={18} className="text-[#7555D9]" />
                          <span className="flex-1 truncate text-sm text-[#20342E]">
                            {collection.name}
                          </span>
                          <ChevronDown size={15} className="text-[#718077]" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border border-dashed border-[#B8C8BC] px-5 py-9 text-center">
                      <FolderOpen size={24} className="mx-auto text-[#53645A]" />
                      <p className="mt-4 text-sm font-medium text-[#20342E]">
                        Create your first collection
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#53645A]">
                        Group papers around a topic, project, or research idea.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCollectionModal(true)}
                        className="mt-5 inline-flex items-center gap-2 bg-[#142D29] px-4 py-2.5 text-xs font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36]"
                      >
                        <Plus size={14} />
                        New collection
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-[#D7E0D8] pt-6 text-xs text-[#718077] sm:flex-row">
              <span>MOuDEL AI · A space for thoughtful research.</span>
              <span>Built for curiosity.</span>
            </footer>

            {error && (
              <p role="alert" className="mt-5 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
        </main>
      </div>

      {/* CREATE COLLECTION MODAL */}
      {showCollectionModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142D29]/55 px-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowCollectionModal(false)
            }
          }}
        >
          <div className="w-full max-w-md border border-[#D7E0D8] bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[#53645A]">
                  Research organization
                </p>
                <h2 className="mt-3 font-serif text-2xl text-[#20342E]">
                  New collection
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowCollectionModal(false)}
                className="text-[#718077] transition-colors hover:text-[#20342E]"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateCollection}>
              <label
                htmlFor="collection-name"
                className="mt-7 block text-sm font-medium text-[#53645A]"
              >
                Collection name
              </label>
              <input
                id="collection-name"
                autoFocus
                value={collectionName}
                onChange={(event) => setCollectionName(event.target.value)}
                placeholder="e.g. Machine Learning Research"
                className="mt-2 w-full border border-[#D7E0D8] bg-[#F3F5EF] px-4 py-3 text-sm text-[#20342E] outline-none transition-colors placeholder:text-[#89968C] focus:border-[#7555D9]"
              />

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCollectionModal(false)}
                  className="px-4 py-2.5 text-xs font-medium text-[#53645A] transition-colors hover:bg-[#EAF0E9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!collectionName.trim()}
                  className="bg-[#142D29] px-5 py-2.5 text-xs font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Create collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
