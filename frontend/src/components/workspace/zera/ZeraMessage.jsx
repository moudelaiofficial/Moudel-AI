
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Sparkles } from 'lucide-react'

export default function ZeraMessage({ message }) {
  const isAssistant = message.role === 'assistant'

  return (
    <article className={isAssistant ? '' : 'flex justify-end'}>
      {isAssistant ? (
        <div className="overflow-hidden border border-[#D7E0D8] bg-white">

          {/* Assistant identity */}
          <div className="flex items-center justify-between border-b border-[#D7E0D8] px-5 py-3 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center bg-[#142D29] font-serif text-sm text-[#F3F5EF]">
                Z
              </div>

              <div>
                <p className="text-xs font-semibold text-[#20342E]">
                  ZERA
                </p>
                <p className="mt-0.5 text-xs text-[#718077]">
                  Research intelligence
                </p>
              </div>
            </div>

            <Sparkles size={16} strokeWidth={1.6} className="text-[#7555D9]" />
          </div>

          {/* Research response */}
          <div className="px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
            <div
              className="
                prose prose-base max-w-none
                font-sans text-sm sm:text-[15px]
                leading-[1.9] text-[#53645A]

                prose-headings:font-serif
                prose-headings:font-normal
                prose-headings:tracking-tight
                prose-headings:text-[#20342E]

                prose-h1:mb-6
                prose-h1:mt-0
                prose-h1:text-3xl
                prose-h1:leading-tight

                prose-h2:mb-5
                prose-h2:mt-11
                prose-h2:border-b
                prose-h2:border-[#D7E0D8]
                prose-h2:pb-3
                prose-h2:text-2xl
                prose-h2:leading-snug

                prose-h3:mb-3
                prose-h3:mt-8
                prose-h3:text-xl
                prose-h3:leading-snug

                prose-p:my-4
                prose-p:leading-[1.9]

                prose-strong:font-semibold
                prose-strong:text-[#20342E]

                prose-ul:my-5
                prose-ol:my-5
                prose-ul:pl-6
                prose-ol:pl-6

                prose-li:my-2
                prose-li:pl-1
                prose-li:leading-8
                prose-li:marker:text-[#7555D9]

                prose-a:font-medium
                prose-a:text-[#7555D9]
                prose-a:underline-offset-4
                hover:prose-a:text-[#5940B5]

                prose-blockquote:my-7
                prose-blockquote:border-l-[3px]
                prose-blockquote:border-[#B8D7C5]
                prose-blockquote:bg-[#EAF0E9]
                prose-blockquote:px-5
                prose-blockquote:py-2
                prose-blockquote:not-italic
                prose-blockquote:text-[#53645A]

                prose-hr:my-9
                prose-hr:border-[#D7E0D8]

                prose-table:text-sm
                prose-th:bg-[#EAF0E9]
                prose-th:px-3
                prose-th:py-3
                prose-th:text-left
                prose-th:font-semibold
                prose-th:text-[#20342E]
                prose-td:border-[#D7E0D8]
                prose-td:px-3
                prose-td:py-3

                prose-code:rounded
                prose-code:bg-[#EAF0E9]
                prose-code:px-1.5
                prose-code:py-0.5
                prose-code:text-[#5940B5]
                prose-code:before:content-none
                prose-code:after:content-none

                prose-pre:rounded-none
                prose-pre:border
                prose-pre:border-[#D7E0D8]
                prose-pre:bg-[#F3F5EF]
                prose-pre:text-[#20342E]
              "
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Editorial footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D7E0D8] bg-[#F3F5EF] px-5 py-3 sm:px-7">
            <span className="text-xs text-[#718077]">
              Moudel / ZERA
            </span>

            <span className="text-xs text-[#718077]">
              Evidence-grounded research
            </span>
          </div>
        </div>
      ) : (
        /* User message */
        <div className="flex max-w-[85%] items-start gap-3">
          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center bg-[#263C36] font-serif text-sm text-[#F3F5EF]">
            M
          </div>

          <div className="border border-[#D7E0D8] bg-[#EAF0E9] px-5 py-4">
            <p className="mb-2 text-xs font-medium text-[#718077]">
              You asked
            </p>

            <div className="whitespace-pre-wrap text-sm leading-7 text-[#20342E]">
              {message.content}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
