
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FolderOpen,
  Search,
  Sparkles,
  RefreshCw,
} from 'lucide-react'

import { getOverviewData } from '../../api/overview.js'

function formatDate(date) {
  if (!date) return ''

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export default function OverviewPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['overview'],
    queryFn: getOverviewData,
    staleTime: 60 * 1000,
  })

  const stats = [
    {
      label: 'Saved papers',
      value: data?.stats.savedPapers ?? 0,
      icon: BookOpen,
    },
    {
      label: 'Collections',
      value: data?.stats.collections ?? 0,
      icon: FolderOpen,
    },
    {
      label: 'Research activity',
      value: data?.stats.researchActivity ?? 0,
      icon: Activity,
    },
  ]

  function handleSearch(event) {
    event.preventDefault()

    const query = searchQuery.trim()

    if (!query) {
      navigate('/workspace/discover')
      return
    }

    navigate('/workspace/discover', {
      state: { searchQuery: query },
    })
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">

      {/* WELCOME */}
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-[#53645A]">
          <Sparkles size={15} className="text-[#7555D9]" />
          Your research desk
        </div>

        <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.12] tracking-tight text-[#20342E] sm:text-5xl lg:text-[56px]">
          Ideas begin with a question.
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-7 text-[#53645A]">
          Explore research, organize your discoveries, and bring your
          ideas together in one thoughtful workspace.
        </p>
      </section>

      {/* RESEARCH SEARCH */}
      <section className="mt-10 max-w-[780px]">
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-3 border border-[#D7E0D8] bg-white px-4 py-4 transition-colors focus-within:border-[#7555D9] sm:px-5"
        >
          <Search size={19} className="shrink-0 text-[#718077]" />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="What are you researching today?"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#20342E] outline-none placeholder:text-[#89968C]"
          />

          <button
            type="submit"
            className="flex shrink-0 items-center gap-2 bg-[#142D29] px-4 py-2.5 text-xs font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9]"
          >
            Search
            <ArrowRight size={14} />
          </button>
        </form>

        <p className="mt-3 text-xs text-[#718077]">
          Search across research papers, topics, and questions.
        </p>
      </section>

      {/* STATISTICS */}
      <section className="mt-14 grid gap-3 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="border border-[#D7E0D8] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#53645A]">{label}</p>
              <Icon size={17} strokeWidth={1.7} className="text-[#7555D9]" />
            </div>

            <p className="mt-5 font-serif text-3xl tabular-nums text-[#20342E]">
              {isPending ? '—' : value}
            </p>
          </div>
        ))}
      </section>

      {/* ERROR STATE */}
      {isError && (
        <div className="mt-8 flex flex-col gap-3 border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-red-800">
              Couldn't load your research overview.
            </p>
            <p className="mt-1 text-xs text-red-700">
              {error?.message || 'Please try again.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 text-xs font-medium text-red-800"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      )}

      {/* LOWER CONTENT */}
      <section className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">

        {/* RECENT RESEARCH */}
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
              onClick={() => navigate('/workspace/library')}
              className="flex items-center gap-1 text-xs font-medium text-[#7555D9] transition-colors hover:text-[#5C40AD]"
            >
              View all <ArrowUpRight size={14} />
            </button>
          </div>

          {isPending ? (
            <div className="space-y-5 py-8">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse border-b border-[#D7E0D8] pb-5"
                >
                  <div className="h-4 w-3/4 bg-[#EAF0E9]" />
                  <div className="mt-3 h-3 w-1/2 bg-[#F0F3ED]" />
                </div>
              ))}
            </div>
          ) : !isError && data?.recentPapers?.length > 0 ? (
            <div className="divide-y divide-[#D7E0D8]">
              {data.recentPapers.map((paper) => (
                <article
                  key={paper.id}
                  className="flex gap-4 py-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EAF0E9] text-[#263C36]">
                    <BookOpen size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words font-serif text-lg leading-snug text-[#20342E]">
                      {paper.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#53645A]">
                      {paper.authors || 'Author information unavailable'}
                    </p>

                    <p className="mt-2 text-xs text-[#718077]">
                      {paper.source && `${paper.source} · `}
                      Saved {formatDate(paper.savedAt)}
                    </p>
                  </div>

                  {paper.paperUrl && (
                    <a
                      href={paper.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 self-center text-xs font-medium text-[#7555D9] transition-colors hover:text-[#5C40AD]"
                    >
                      Open
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : !isError ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#EAF0E9] text-[#263C36]">
                <BookOpen size={21} />
              </div>

              <h3 className="mt-5 font-serif text-xl text-[#20342E]">
                Your research story starts here.
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#53645A]">
                Papers you save will appear here.
                Start by discovering something interesting.
              </p>

              <button
                type="button"
                onClick={() => navigate('/workspace/discover')}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#7555D9] transition-colors hover:text-[#5C40AD]"
              >
                <Compass size={15} />
                Explore research
              </button>
            </div>
          ) : null}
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
              onClick={() => navigate('/workspace/collections')}
              className="flex items-center gap-1 text-xs font-medium text-[#7555D9] transition-colors hover:text-[#5C40AD]"
            >
              View all <ArrowUpRight size={14} />
            </button>
          </div>

          {isPending ? (
            <div className="mt-8 space-y-3">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="h-20 animate-pulse bg-[#EAF0E9]"
                />
              ))}
            </div>
          ) : !isError && data?.recentCollections?.length > 0 ? (
            <div className="mt-5 space-y-3">
              {data.recentCollections.map((collection) => (
                <button
                  key={collection.id}
                  type="button"
                  onClick={() => navigate('/workspace/collections')}
                  className="flex w-full items-center gap-3 border border-[#D7E0D8] bg-white p-4 text-left transition-colors hover:border-[#B8D7C5] hover:bg-[#F8FAF6]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EAF0E9] text-[#263C36]">
                    <FolderOpen size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#20342E]">
                      {collection.name}
                    </p>

                    <p className="mt-1 text-xs text-[#718077]">
                      {collection.paperCount}{' '}
                      {collection.paperCount === 1 ? 'paper' : 'papers'}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-[#718077]"
                  />
                </button>
              ))}
            </div>
          ) : !isError ? (
            <div className="mt-8 border border-dashed border-[#B8C5BA] px-5 py-9 text-center">
              <FolderOpen size={24} className="mx-auto text-[#718077]" />

              <p className="mt-4 text-sm font-medium text-[#20342E]">
                No collections yet
              </p>

              <p className="mt-2 text-sm leading-5 text-[#53645A]">
                Organize papers around topics, projects, or research ideas.
              </p>

              <button
                type="button"
                onClick={() => navigate('/workspace/collections')}
                className="mt-5 inline-flex items-center gap-2 bg-[#142D29] px-4 py-2.5 text-xs font-medium text-[#F3F5EF] transition-colors hover:bg-[#263C36]"
              >
                <FolderOpen size={14} />
                Manage collections
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <footer className="mt-12 border-t border-[#D7E0D8] pt-6 text-xs text-[#718077]">
        MOUDEL AI · A space for thoughtful research.
      </footer>
    </div>
  )
}
