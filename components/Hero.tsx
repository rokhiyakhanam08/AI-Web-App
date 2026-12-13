import { ArrowDown, CheckCircle2 } from "lucide-react";

const HIGHLIGHTS = [
  "3 Exam-Focused Formats",
  "Real-Time Streaming",
  "Strictly Grounded in Your Notes",
];

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center rounded-full border border-[#DFDBD2] bg-[#F3EFE7] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#4E6B58] uppercase">
          Built for University &amp; College Exam Prep
        </p>

        <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#1A1F1C] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
          Your notes. Smarter. Simpler.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4E5550] sm:text-lg">
          Transform lengthy study material into clear summaries, structured notes
          and exam-ready answers.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#summarizer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#4E6B58] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all hover:bg-[#405949] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
          >
            <span>Start Summarizing</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#how-it-works"
            className="inline-flex items-center rounded-xl border border-[#DDD8CE] bg-white px-5 py-3 text-sm font-semibold text-[#2E3430] transition-colors hover:bg-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
          >
            See How It Works
          </a>
        </div>

        <ul
          aria-label="Key capabilities"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#545C56] sm:text-sm"
        >
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 text-[#5A7A65]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
