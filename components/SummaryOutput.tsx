"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  AlertCircle,
  BookMarked,
  Check,
  Copy,
  Download,
  FileText,
  GraduationCap,
  RefreshCw,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import type { SummaryLength, SummaryMode } from "@/lib/validation";

const MODE_LABELS: Record<SummaryMode, string> = {
  "quick-revision": "Quick Revision",
  "detailed-notes": "Detailed Study Notes",
  "exam-ready": "Exam-Ready Answer",
};

const LENGTH_LABELS: Record<SummaryLength, string> = {
  short: "Short",
  medium: "Medium",
  detailed: "Detailed",
};

interface SummaryOutputProps {
  output: string;
  isLoading: boolean;
  error: string | null;
  activeMode: SummaryMode;
  activeLength: SummaryLength;
  hasInput: boolean;
  onRegenerate: () => void;
  onClearOutput: () => void;
}

export function SummaryOutput({
  output,
  isLoading,
  error,
  activeMode,
  activeLength,
  hasInput,
  onRegenerate,
  onClearOutput,
}: SummaryOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = output;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `studyscribe-${activeMode}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const hasContent = output.trim().length > 0;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#E5E0D7] bg-white shadow-xs">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE9E0] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF3EE] text-[#4E6B58]">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#1F2421]">
              {hasContent || isLoading
                ? `${MODE_LABELS[activeMode]} Result`
                : "Generated Study Notes"}
            </h2>
            <p className="text-xs text-[#646C66]">
              {isLoading
                ? `Streaming ${LENGTH_LABELS[activeLength].toLowerCase()} output...`
                : hasContent
                  ? `${MODE_LABELS[activeMode]} · ${LENGTH_LABELS[activeLength]} length`
                  : "Your structured notes will appear here"}
            </p>
          </div>
        </div>

        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4DFD7] bg-[#EDF3EE] px-3 py-1 text-xs font-medium text-[#3A5443]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4E6B58]" />
            <span>Generating...</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-[#E6C7C2] bg-[#FDF6F5] p-4 text-sm text-[#7A2E25]"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B44336]"
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="font-semibold text-[#64231C]">
                  Could not generate summary
                </p>
                <p className="mt-1 leading-relaxed text-[#7A2E25]">{error}</p>
                {hasInput && !isLoading && (
                  <button
                    type="button"
                    onClick={onRegenerate}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#DEC1BC] bg-white px-3 py-1.5 text-xs font-semibold text-[#64231C] transition-colors hover:bg-[#FAF1EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B44336]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {!hasContent && !isLoading && !error && (
          <div className="flex h-full min-h-[340px] flex-col justify-center py-4">
            <div className="mx-auto max-w-md text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2DDD4] bg-[#F7F4EE] text-[#4E6B58]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#1F2421]">
                Ready to transform your notes
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C645E]">
                Paste your lecture notes or textbook excerpt on the left, pick a
                study mode, and click{" "}
                <span className="font-medium text-[#2E3430]">
                  Generate Summary
                </span>
                .
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F4] p-3.5">
                <Zap
                  className="h-4 w-4 text-[#4E6B58]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-[#1F2421]">
                  Quick Revision
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6761]">
                  Main points, definitions, key facts &amp; a revision checklist.
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F4] p-3.5">
                <BookMarked
                  className="h-4 w-4 text-[#4E6B58]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-[#1F2421]">
                  Detailed Notes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6761]">
                  Topic-wise subheadings, examples &amp; key takeaways.
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F4] p-3.5">
                <GraduationCap
                  className="h-4 w-4 text-[#4E6B58]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-[#1F2421]">
                  Exam-Ready Answer
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6761]">
                  Introduction, structured points &amp; formal conclusion.
                </p>
              </div>
            </div>
          </div>
        )}

        {isLoading && !hasContent && (
          <div
            aria-label="Generating study notes"
            className="flex min-h-[340px] flex-col justify-center space-y-4 py-6"
          >
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#4E6B58]">
              <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#4E6B58]" />
              <span>Reading your study material and structuring notes...</span>
            </div>
            <div className="space-y-3">
              <div className="h-4 w-1/3 animate-pulse rounded-md bg-[#EFECE5]" />
              <div className="h-3.5 w-full animate-pulse rounded-md bg-[#F4F1EB]" />
              <div className="h-3.5 w-5/6 animate-pulse rounded-md bg-[#F4F1EB]" />
              <div className="h-3.5 w-4/6 animate-pulse rounded-md bg-[#F4F1EB]" />
              <div className="pt-2 h-4 w-2/5 animate-pulse rounded-md bg-[#EFECE5]" />
              <div className="h-3.5 w-full animate-pulse rounded-md bg-[#F4F1EB]" />
              <div className="h-3.5 w-3/4 animate-pulse rounded-md bg-[#F4F1EB]" />
            </div>
          </div>
        )}

        {hasContent && (
          <div className="study-prose min-h-[340px]">
            <ReactMarkdown>{output}</ReactMarkdown>
            {isLoading && (
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-xs bg-[#4E6B58] align-middle"
              />
            )}
          </div>
        )}
      </div>

      {/* Action footer */}
      {(hasContent || isLoading) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EDE9E0] bg-[#FAF8F5] px-5 py-3.5 rounded-b-2xl sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!hasContent || isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD8CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E3430] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4E6B58]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Result</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!hasContent || isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD8CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E3430] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download as .txt</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRegenerate}
              disabled={!hasInput || isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD8CF] bg-[#EDF3EE] px-3 py-1.5 text-xs font-semibold text-[#3A5443] transition-colors hover:bg-[#E1ECE4] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Generate Again</span>
            </button>

            <button
              type="button"
              onClick={onClearOutput}
              disabled={!hasContent || isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD8CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C645E] transition-colors hover:bg-[#F3EFE8] hover:text-[#1F2421] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Result</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
