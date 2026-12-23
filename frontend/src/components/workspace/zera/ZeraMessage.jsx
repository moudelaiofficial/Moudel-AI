import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function ZeraMessage({ message }) {
  const isAssistant = message.role === 'assistant'

  return (
    <article className={isAssistant ? '' : 'flex justify-end'}>
      {isAssistant ? (
        <div className="border border-[#D7E0D8] bg-white">
          {/* Assistant label */}
          <div className="border-b border-[#D7E0D8] px-5 py-3 sm:px-8 lg:px-10">
            <p className="font-serif text-base tracking-tight text-[#20342E]">
              ZERA
            </p>
          </div>

          {/* Response */}
          <div className="px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
            <div
              className="
                max-w-none break-words text-[15px] leading-7 text-[#20342E]

                [&>*:first-child]:mt-0
                [&>*:last-child]:mb-0

                [&_h1]:mb-5 [&_h1]:mt-0 [&_h1]:font-serif [&_h1]:text-3xl
                [&_h1]:font-normal [&_h1]:leading-tight [&_h1]:tracking-[-0.02em]

                [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl
                [&_h2]:font-normal [&_h2]:leading-snug [&_h2]:tracking-[-0.015em]

                [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-xl
                [&_h3]:font-normal [&_h3]:leading-snug

                [&_h4]:mb-2 [&_h4]:mt-6 [&_h4]:text-sm [&_h4]:font-semibold

                [&_p]:my-4

                [&_strong]:font-semibold

                [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6
                [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6
                [&_li]:my-1.5 [&_li]:pl-1
                [&_li::marker]:text-[#7555D9]

                [&_a]:text-[#6245BD] [&_a]:underline [&_a]:decoration-[#B8D7C5]
                [&_a]:underline-offset-4 [&_a:hover]:decoration-[#7555D9]

                [&_blockquote]:my-6 [&_blockquote]:border-l-2
                [&_blockquote]:border-[#B8D7C5] [&_blockquote]:pl-4
                [&_blockquote]:text-[#53645A]

                [&_hr]:my-8 [&_hr]:border-[#D7E0D8]

                [&_table]:my-6 [&_table]:block [&_table]:w-full
                [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm
                [&_th]:border-b [&_th]:border-[#B8C8BC] [&_th]:bg-[#E8EEE8]
                [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold
                [&_td]:border-b [&_td]:border-[#D7E0D8] [&_td]:px-3 [&_td]:py-2

                [&_code]:bg-[#E8EEE8] [&_code]:px-1.5 [&_code]:py-0.5
                [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-[#263C36]

                [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:border
                [&_pre]:border-[#D7E0D8] [&_pre]:bg-[#F3F5EF] [&_pre]:p-4
                [&_pre]:text-[13px] [&_pre]:leading-6
                [&_pre_code]:bg-transparent [&_pre_code]:p-0

                [&_img]:max-w-full
              "
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      ) : (
        /* User message */
        <div className="max-w-[85%] border border-[#B8D7C5] bg-[#E2ECE4] px-5 py-4">
          <span className="sr-only">You asked: </span>

          <div className="whitespace-pre-wrap text-left text-sm leading-7 text-[#20342E]">
            {message.content}
          </div>
        </div>
      )}
    </article>
  )
}