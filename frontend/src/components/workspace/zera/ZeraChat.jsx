
import { useState } from 'react'
import {
  ArrowUp,
  LoaderCircle,
  Sparkles,
  BookOpen,
  Search,
  MessageSquare,
  Library,
  ArrowDown,
  Command,
} from 'lucide-react'

import { sendZeraMessage } from '../../../api/zera.js'
import ZeraMessage from './ZeraMessage.jsx'
import PaperCard from './PaperCard.jsx'

const suggestions = [
  {
    category: 'Language models',
    title: 'What are the latest trends in large language models?',
  },
  {
    category: 'Research methods',
    title: 'How has retrieval-augmented generation evolved?',
  },
  {
    category: 'Artificial intelligence',
    title: 'What are the recent developments in multimodal AI?',
  },
  {
    category: 'Emerging research',
    title: 'Find research on AI agents and tool use.',
  },
]

export default function ZeraChat() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const latestAssistant = [...messages]
    .reverse()
    .find((message) => message.role === 'assistant')

  const totalSources = latestAssistant?.sources?.length ?? 0

  async function handleSend(value = input) {
    const question = value.trim()

    if (!question || loading) return

    setInput('')
    setError('')
    setLoading(true)

    setMessages((current) => [
      ...current,
      {
        role: 'user',
        content: question,
      },
    ])

    try {
      const result = await sendZeraMessage(question)

      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: result.answer,
          sources: result.sources ?? [],
          research: result.research,
        },
      ])
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    handleSend()
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#F3F5EF] font-sans text-[#20342E]">

      {/* Workspace heading */}
      <div className="border-b border-[#D7E0D8] bg-[#142D29] text-[#F3F5EF]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-end lg:px-12">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#B8D7C5]">
              <Sparkles size={14} />
              <span>Moudel / Research workspace</span>
            </div>

            <h1 className="font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              Research with ZERA.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#D0DBD2]">
              Explore literature, connect ideas and discover
              knowledge through evidence-grounded research.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start border border-[#496158] px-3 py-2 lg:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8D7C5]" />
            <span className="text-xs font-medium text-[#D0DBD2]">
              Research assistant
            </span>
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12 lg:px-12">

        {/* Main research conversation */}
        <section className="flex min-w-0 flex-col">
          <div className="mb-6 flex items-center justify-between border-b border-[#D7E0D8] pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare size={15} className="text-[#7555D9]" />
              <span className="text-xs font-medium text-[#53645A]">
                Research conversation
              </span>
            </div>

            <span className="text-xs text-[#718077]">
              {messages.filter((message) => message.role === 'user').length} questions
            </span>
          </div>

          {messages.length === 0 ? (
            <div className="flex-1">
              <div className="py-10 sm:py-16">
                <p className="mb-4 text-sm text-[#718077]">
                  Your next discovery begins here.
                </p>

                <h2 className="max-w-xl font-serif text-3xl font-normal leading-tight text-[#20342E] sm:text-4xl">
                  What would you like to investigate?
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#53645A]">
                  Ask a question, explore a research direction or
                  investigate connections across different disciplines.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={suggestion.title}
                    type="button"
                    onClick={() => handleSend(suggestion.title)}
                    disabled={loading}
                    className="group border border-[#D7E0D8] bg-white p-5 text-left transition-colors hover:border-[#B8D7C5] hover:bg-[#EAF0E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#718077]">
                        {suggestion.category}
                      </span>

                      <span className="font-mono text-xs text-[#8A9A8F]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="font-serif text-lg leading-7 text-[#20342E] transition-colors group-hover:text-[#7555D9]">
                      {suggestion.title}
                    </p>

                    <div className="mt-5 flex items-center justify-end">
                      <ArrowUp
                        size={16}
                        className="rotate-45 text-[#7555D9] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 space-y-8">
              {messages.map((message, index) => (
                <div key={index} className="space-y-5">
                  <ZeraMessage message={message} />

                  {message.role === 'assistant' && (
                    <div className="ml-0 sm:ml-5">
                      {message.research && (
                        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#D7E0D8] py-3 text-xs text-[#718077]">
                          <span>
                            Retrieved{' '}
                            <strong className="font-medium text-[#20342E]">
                              {message.research.total_found ?? message.research.retrieved ?? 0}
                            </strong>
                          </span>

                          <span>
                            Analysed{' '}
                            <strong className="font-medium text-[#20342E]">
                              {message.research.analysed ?? 0}
                            </strong>
                          </span>

                          {message.research.corpus_retrieved != null && (
                            <span>
                              Corpus{' '}
                              <strong className="font-medium text-[#20342E]">
                                {message.research.corpus_retrieved}
                              </strong>
                            </span>
                          )}
                        </div>
                      )}

                      {message.sources?.length > 0 && (
                        <details className="group overflow-hidden border border-[#D7E0D8] bg-white" open>
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F3F5EF] sm:px-6">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center bg-[#EAF0E9] text-[#263C36]">
                                <BookOpen size={16} />
                              </div>

                              <div>
                                <h3 className="font-serif text-lg text-[#20342E]">
                                  Research library
                                </h3>

                                <p className="mt-0.5 text-xs text-[#718077]">
                                  {message.sources.length} supporting papers
                                </p>
                              </div>
                            </div>

                            <ArrowDown
                              size={16}
                              className="shrink-0 text-[#718077] transition-transform group-open:rotate-180"
                            />
                          </summary>

                          <div className="border-t border-[#D7E0D8] px-5 sm:px-6">
                            {message.sources.map((paper, paperIndex) => (
                              <PaperCard
                                key={paper.id || paper.openalex_id || paperIndex}
                                paper={paper}
                                index={paperIndex + 1}
                              />
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 border border-[#D7E0D8] bg-white px-5 py-4 text-sm text-[#53645A]">
                  <LoaderCircle
                    size={17}
                    className="animate-spin text-[#7555D9]"
                  />
                  <span className="font-serif text-base">
                    Exploring literature and connecting research...
                  </span>
                </div>
              )}

              <div />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="sticky bottom-0 z-10 mt-10 border border-[#D7E0D8] bg-white"
          >
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Ask a research question..."
              rows={2}
              disabled={loading}
              className="w-full resize-none bg-transparent px-5 py-4 font-sans text-base leading-7 text-[#20342E] outline-none placeholder:text-[#8A9A8F] disabled:opacity-50"
            />

            <div className="flex items-center justify-between border-t border-[#D7E0D8] px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-[#718077]">
                <Command size={13} />
                <span>Enter to send · Shift + Enter for new line</span>
              </div>

              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send research question"
                className="flex h-9 w-9 items-center justify-center bg-[#142D29] text-[#F3F5EF] transition-colors hover:bg-[#263C36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </form>

          <p className="mt-3 text-center text-xs text-[#718077]">
            ZERA generates research insights grounded in retrieved academic abstracts.
          </p>
        </section>

        {/* Contextual research panel */}
        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-7">
            <section className="border border-[#D7E0D8] bg-white p-5">
              <div className="mb-5 flex items-center gap-2">
                <Library size={15} className="text-[#7555D9]" />
                <h3 className="text-xs font-medium text-[#53645A]">
                  Research desk
                </h3>
              </div>

              <p className="font-serif text-2xl text-[#20342E]">
                {messages.length === 0 ? 'An open field.' : 'Your inquiry.'}
              </p>

              <p className="mt-2 text-sm leading-6 text-[#53645A]">
                {messages.length === 0
                  ? 'Begin with a question. ZERA will explore the literature and bring relevant research into your workspace.'
                  : 'Your conversation is exploring research through the shared literature collection.'}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="border-t border-[#D7E0D8] pt-3">
                  <p className="font-serif text-2xl text-[#20342E]">
                    {messages.filter((message) => message.role === 'user').length}
                  </p>
                  <p className="mt-1 text-xs text-[#718077]">
                    Questions
                  </p>
                </div>

                <div className="border-t border-[#D7E0D8] pt-3">
                  <p className="font-serif text-2xl text-[#20342E]">
                    {totalSources}
                  </p>
                  <p className="mt-1 text-xs text-[#718077]">
                    Latest sources
                  </p>
                </div>
              </div>
            </section>

            <section className="border-t border-[#D7E0D8] pt-5">
              <div className="mb-4 flex items-center gap-2">
                <Search size={14} className="text-[#7555D9]" />
                <h3 className="text-xs font-medium text-[#53645A]">
                  Explore disciplines
                </h3>
              </div>

              <div className="space-y-0">
                {[
                  'Artificial intelligence',
                  'Machine learning',
                  'Language models',
                  'Computer science',
                  'Cybersecurity',
                  'Engineering & IoT',
                ].map((topic, index) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between border-b border-[#D7E0D8] py-3 text-sm text-[#53645A]"
                  >
                    <span>{topic}</span>
                    <span className="font-mono text-xs text-[#8A9A8F]">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-[#718077]">
                Research areas are illustrative. ZERA discovers relevant
                disciplines dynamically from your questions.
              </p>
            </section>

            <section className="bg-[#EAF0E9] p-5">
              <Sparkles size={17} className="text-[#7555D9]" />

              <h3 className="mt-3 font-serif text-xl text-[#20342E]">
                Follow the evidence.
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#53645A]">
                Explore connections across papers, disciplines and
                emerging research directions.
              </p>
            </section>
          </div>
        </aside>
      </div>
    </main>
  )
}
