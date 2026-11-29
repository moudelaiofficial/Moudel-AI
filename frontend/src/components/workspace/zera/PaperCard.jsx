
import {
  ArrowUpRight,
  FileText,
  Quote,
  CalendarDays,
} from 'lucide-react'

export default function PaperCard({ paper, index }) {
  return (
    <article className="group border-t border-[#D7E0D8] py-5 first:border-t-0">
      <div className="flex gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D7E0D8] bg-[#EAF0E9] font-mono text-xs text-[#53645A]">
          {String(index).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex-1">
          <h4 className="font-serif text-lg leading-7 text-[#20342E] transition-colors group-hover:text-[#7555D9]">
            {paper.title || 'Untitled research paper'}
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#53645A]">
            {paper.authors?.slice(0, 3).join(', ') || 'Authors unavailable'}
            {paper.authors?.length > 3 && ' et al.'}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#718077]">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={13} strokeWidth={1.7} />
              {paper.publication_date || 'Date unavailable'}
            </span>

            <span className="flex items-center gap-1.5">
              <Quote size={13} strokeWidth={1.7} />
              {paper.citation_count ?? 0} citations
            </span>
          </div>

          {(paper.paper_url || paper.pdf_url) && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {paper.paper_url && (
                <a
                  href={paper.paper_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7555D9] transition-colors hover:text-[#5940B5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]"
                >
                  View paper
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </a>
              )}

              {paper.pdf_url && (
                <a
                  href={paper.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7555D9] transition-colors hover:text-[#5940B5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7555D9]"
                >
                  <FileText size={14} strokeWidth={1.8} />
                  Read PDF
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
