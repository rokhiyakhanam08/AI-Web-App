import { BookCheck, ClipboardPaste, ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Paste your study material",
    description:
      "Drop in lecture notes, PowerPoint slide text, or textbook chapters up to 20,000 characters.",
    icon: ClipboardPaste,
  },
  {
    step: "02",
    title: "Choose format & depth",
    description:
      "Select Quick Revision, Detailed Study Notes, or Exam-Ready Answer and pick your preferred length.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Stream & study immediately",
    description:
      "Watch structured notes stream in real time, then copy or download them as a clean .txt file.",
    icon: Sparkles,
  },
];

const PRINCIPLES = [
  {
    title: "Grounded in your source",
    description:
      "StudyScribe instructs Gemini to stay strictly within your supplied text—never inventing facts, definitions, or figures.",
    icon: ShieldCheck,
  },
  {
    title: "Exam-ready clarity",
    description:
      "Technical terms are preserved while complex paragraphs are reorganized into clear headings, definitions, and checklists.",
    icon: BookCheck,
  },
];

export function InfoSections() {
  return (
    <>
      <section
        id="how-it-works"
        className="border-t border-[#E5E0D7] bg-[#F5F2EB]/60 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#4E6B58] uppercase">
              How It Works
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">
              From raw lecture notes to exam clarity in seconds
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#E5E0D7] bg-white p-6 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3EE] text-[#4E6B58]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#8A918B]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#1F2421]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555C57]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-[#E5E0D7] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#4E6B58] uppercase">
                About StudyScribe
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">
                Designed for focused academic revision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555C57] sm:text-base">
                University students often spend hours condensing dense slides
                and textbook chapters before semester exams. StudyScribe
                streamlines that preparation without storing your notes or
                adding distractions.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E5E0D7] bg-white p-5 shadow-2xs"
                  >
                    <Icon
                      className="h-5 w-5 text-[#4E6B58]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-sm font-semibold text-[#1F2421]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#555C57]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
