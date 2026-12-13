import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5E0D7] bg-[#F5F2EB]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4E6B58] text-[#FAF8F5]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold text-[#1F2421]">
                StudyScribe
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#555C57]">
              Turn your study material into knowledge. Built for university and
              college students preparing for semester examinations.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-sm text-[#555C57] md:text-right">
            <p className="font-medium text-[#343A35]">
              Built with Next.js, TypeScript, Tailwind CSS &amp; Google Gemini API
            </p>
            <p className="text-xs text-[#6B726D]">
              &copy; 2026 StudyScribe. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
