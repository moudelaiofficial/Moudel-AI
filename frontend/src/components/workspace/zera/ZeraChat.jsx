import { useState } from 'react'

import { sendZeraMessage } from '../../../api/zera.js'
import ZeraMessage from './ZeraMessage.jsx'
import PaperCard from './PaperCard.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7555D9]'

const transition =
  'transition-colors duration-150 motion-reduce:transition-none'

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

  const questionCount = messages.filter(
    (message) => message.role === 'user'
  ).length

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#F3F5EF] text-left font-sans text-[#20342E]">
      {/* Page heading */}
      <div className="border-b border-[#D7E0D8]">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          <h1 className="m-0 font-serif text-4xl font-normal tracking-[-0.03em] text-[#20342E] sm:text-5xl">
            Research with ZERA
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#53645A]">
            Ask a research question. ZERA searches the literature and
            answers from the academic abstracts it retrieves.
          </p>
        </div>
      </div>

      {/* Workspace */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14 lg:px-12">
        {/* Main conversation */}
        <section className="flex min-w-0 flex-col">
          <div className="mb-6 flex items-center justify-between border-b border-[#D7E0D8] pb-3">
            <h2 className="m-0 text-xs font-medium text-[#53645A]">
              Conversation
            </h2>

            <span className="text-xs text-[#718077]">
              {questionCount} {questionCount === 1 ? 'question' : 'questions'}
            </span>
          </div>

          {messages.length === 0 ? (
            <div className="flex-1">
              <div className="pb-10 pt-4 sm:pb-12">
                <h2 className="m-0 max-w-xl font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-[#20342E] sm:text-4xl">
                  What would you like to investigate?
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#53645A]">
                  Type a question below, or start from one of these.
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion) => (
                  <li key={suggestion.title}>
                    <button
                      type="button"
                      onClick={() => handleSend(suggestion.title)}
                      disabled={loading}
                      className={`block h-full w-full border border-[#D7E0D8] bg-white p-5 text-left hover:border-[#263C36] disabled:cursor-not-allowed disabled:opacity-50 ${transition} ${focusRing}`}
                    >
                      <span className="block text-xs text-[#718077]">
                        {suggestion.category}
                      </span>

                      <span className="mt-3 block font-serif text-lg leading-7 text-[#20342E]">
                        {suggestion.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex-1 space-y-8">
              {messages.map((message, index) => (
                <div key={index} className="space-y-5">
                  <ZeraMessage message={message} />

                  {message.role === 'assistant' && (
                    <div className="ml-0 sm:ml-5">
                      {message.research && (
                        <dl className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#D7E0D8] py-3 text-xs text-[#718077]">
                          <div className="flex gap-1.5">
                            <dt>Retrieved</dt>
                            <dd className="m-0 font-medium text-[#20342E]">
                              {message.research.total_found ??
                                message.research.retrieved ??
                                0}
                            </dd>
                          </div>

                          <div className="flex gap-1.5">
                            <dt>Analysed</dt>
                            <dd className="m-0 font-medium text-[#20342E]">
                              {message.research.analysed ?? 0}
                            </dd>
                          </div>

                          {message.research.corpus_retrieved != null && (
                            <div className="flex gap-1.5">
                              <dt>Corpus</dt>
                              <dd className="m-0 font-medium text-[#20342E]">
                                {message.research.corpus_retrieved}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}

                      {message.sources?.length > 0 && (
                        <details
                          className="group border border-[#D7E0D8] bg-white"
                          open
                        >
                          <summary
                            className={`flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-[#F3F5EF] sm:px-6 ${transition} ${focusRing}`}
                          >
                            <div>
                              <h3 className="m-0 font-serif text-lg font-normal text-[#20342E]">
                                Sources
                              </h3>

                              <p className="mt-0.5 text-xs text-[#718077]">
                                {message.sources.length} supporting{' '}
                                {message.sources.length === 1
                                  ? 'paper'
                                  : 'papers'}
                              </p>
                            </div>

                            <span className="shrink-0 text-xs text-[#53645A] underline decoration-[#B8D7C5] underline-offset-4">
                              <span className="group-open:hidden">Show</span>
                              <span className="hidden group-open:inline">
                                Hide
                              </span>
                            </span>
                          </summary>

                          <div className="border-t border-[#D7E0D8] px-5 sm:px-6">
                            {message.sources.map((paper, paperIndex) => (
                              <PaperCard
                                key={
                                  paper.id || paper.openalex_id || paperIndex
                                }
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
                <p
                  role="status"
                  className="border border-[#D7E0D8] bg-white px-5 py-4 font-serif text-base text-[#53645A] motion-safe:animate-pulse"
                >
                  Exploring the literature…
                </p>
              )}

              <div />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 border-l-2 border-[#913F32] bg-[#F8EDE9] px-4 py-3 text-sm leading-6 text-[#913F32]"
            >
              {error}
            </p>
          )}

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="sticky bottom-0 z-10 mt-10 border border-[#B8C8BC] bg-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#7555D9]"
          >
            <label htmlFor="zera-question" className="sr-only">
              Research question
            </label>

            <textarea
              id="zera-question"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Ask a research question…"
              rows={2}
              disabled={loading}
              className="w-full resize-none bg-transparent px-5 py-4 font-sans text-base leading-7 text-[#20342E] outline-none placeholder:text-[#718077] disabled:opacity-50"
            />

            <div className="flex items-center justify-between gap-4 border-t border-[#D7E0D8] px-4 py-3">
              <p className="m-0 text-xs text-[#718077]">
                Enter to send. Shift + Enter for a new line.
              </p>

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className={`h-9 bg-[#142D29] px-5 text-sm font-medium text-[#F3F5EF] hover:bg-[#263C36] disabled:cursor-not-allowed disabled:opacity-40 ${transition} ${focusRing}`}
              >
                Send
              </button>
            </div>
          </form>

          <p className="mt-3 text-xs leading-5 text-[#718077]">
            ZERA generates research insights grounded in retrieved
            academic abstracts.
          </p>
        </section>

        {/* Session summary */}
        <aside className="hidden lg:block" aria-label="Session summary">
          <div className="sticky top-8">
            <h2 className="m-0 text-xs font-medium text-[#53645A]">
              This session
            </h2>

            <dl className="mt-4 border-t border-[#D7E0D8]">
              <div className="flex items-baseline justify-between border-b border-[#D7E0D8] py-3">
                <dt className="text-sm text-[#53645A]">Questions</dt>
                <dd className="m-0 font-serif text-2xl text-[#20342E]">
                  {questionCount}
                </dd>
              </div>

              <div className="flex items-baseline justify-between border-b border-[#D7E0D8] py-3">
                <dt className="text-sm text-[#53645A]">
                  Sources in latest answer
                </dt>
                <dd className="m-0 font-serif text-2xl text-[#20342E]">
                  {totalSources}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-sm leading-6 text-[#53645A]">
              {messages.length === 0
                ? 'Ask a question to begin. Retrieved papers will be listed with each answer.'
                : 'Answers draw on the shared literature collection.'}
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}