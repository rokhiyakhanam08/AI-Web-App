"use client";

import { useRef, useState } from "react";
import {
  BookMarked,
  FilePlus2,
  GraduationCap,
  Loader2,
  RotateCcw,
  Sparkles,
  Square,
  Zap,
} from "lucide-react";
import { SAMPLE_STUDY_NOTES } from "@/lib/sample-notes";
import {
  MAX_INPUT_CHARS,
  type SummaryLength,
  type SummaryMode,
} from "@/lib/validation";
import { SummaryOutput } from "./SummaryOutput";

const MODE_OPTIONS: {
  value: SummaryMode;
  label: string;
  description: string;
  icon: typeof Zap;
}[] = [
  {
    value: "quick-revision",
    label: "Quick Revision",
    description: "Main points, definitions & checklist",
    icon: Zap,
  },
  {
    value: "detailed-notes",
    label: "Detailed Study Notes",
    description: "Topic-wise explanations & takeaways",
    icon: BookMarked,
  },
  {
    value: "exam-ready",
    label: "Exam-Ready Answer",
    description: "Structured intro, body & conclusion",
    icon: GraduationCap,
  },
];

const LENGTH_OPTIONS: { value: SummaryLength; label: string }[] = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "detailed", label: "Detailed" },
];

export function Summarizer() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<SummaryMode>("quick-revision");
  const [length, setLength] = useState<SummaryLength>("medium");

  const [output, setOutput] = useState("");
  const [activeMode, setActiveMode] = useState<SummaryMode>("quick-revision");
  const [activeLength, setActiveLength] = useState<SummaryLength>("medium");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const charCount = text.length;
  const isOverLimit = charCount > MAX_INPUT_CHARS;

  const validateInput = (value: string): string | null => {
    if (value.trim().length === 0) {
      return "Please paste some study material before generating a summary.";
    }
    if (value.length > MAX_INPUT_CHARS) {
      return `Your text is ${value.length.toLocaleString()} characters. Please keep it under ${MAX_INPUT_CHARS.toLocaleString()} characters.`;
    }
    return null;
  };

  const handleGenerate = async () => {
    if (isLoading) return;

    const clientError = validateInput(text);
    if (clientError) {
      setValidationError(clientError);
      return;
    }

    setValidationError(null);
    setError(null);
    setOutput("");
    setActiveMode(mode);
    setActiveLength(length);
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, mode, length }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let message = "Something went wrong while generating your summary.";
        try {
          const data = (await response.json()) as { error?: string };
          if (data?.error) {
            message = data.error;
          }
        } catch {
          if (response.status === 429) {
            message = "Too many requests. Please wait a moment and try again.";
          } else if (response.status >= 500) {
            message =
              "The server encountered an error. Please try again in a moment.";
          }
        }
        setError(message);
        return;
      }

      if (!response.body) {
        setError(
          "Streaming is unavailable in this browser response. Please try again."
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          setOutput((prev) => prev + chunk);
        }
      }

      // Flush any trailing decoded bytes
      const trailing = decoder.decode();
      if (trailing) {
        setOutput((prev) => prev + trailing);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // User stopped generation intentionally
        return;
      }
      setError(
        "The connection was interrupted while streaming your notes. Please check your internet connection and try again."
      );
    } finally {
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  };

  const handleStop = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
  };

  const handleLoadSample = () => {
    if (isLoading) return;
    setText(SAMPLE_STUDY_NOTES);
    setValidationError(null);
    setError(null);
  };

  const handleReset = () => {
    if (isLoading) {
      handleStop();
    }
    setText("");
    setOutput("");
    setError(null);
    setValidationError(null);
  };

  const handleTextChange = (value: string) => {
    setText(value);
    if (validationError) {
      setValidationError(null);
    }
  };

  return (
    <section
      id="summarizer"
      aria-label="StudyScribe Summarizer Workspace"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Input panel */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl border border-[#E5E0D7] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#1F2421]">
                Study Material
              </h2>
              <p className="text-xs text-[#646C66]">
                Paste lecture notes, PPT text, or textbook excerpts
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD8CE] bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-[#343A35] transition-colors hover:bg-[#EFEBE2] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
              >
                <FilePlus2 className="h-3.5 w-3.5 text-[#4E6B58]" aria-hidden="true" />
                <span>Sample Notes</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD8CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C645E] transition-colors hover:bg-[#F3EFE8] hover:text-[#1F2421] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Textarea */}
          <div className="mt-4 flex-1 flex flex-col">
            <label htmlFor="study-input" className="sr-only">
              Study material input
            </label>
            <textarea
              id="study-input"
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Paste your lecture notes, study material or textbook content here..."
              rows={11}
              aria-invalid={Boolean(validationError) || isOverLimit}
              aria-describedby="char-counter input-error"
              className={`w-full flex-1 resize-y rounded-xl border bg-[#FCFBF8] p-4 text-sm leading-relaxed text-[#1F2421] placeholder:text-[#8A918B] transition-colors focus:outline-none focus:ring-2 ${
                validationError || isOverLimit
                  ? "border-[#D98276] focus:border-[#B44336] focus:ring-[#B44336]/20"
                  : "border-[#E2DDD4] focus:border-[#5A7A65] focus:ring-[#5A7A65]/20"
              }`}
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div id="input-error" role="alert" className="min-h-4 text-[#B44336] font-medium">
                {validationError}
              </div>
              <div
                id="char-counter"
                className={`font-mono tabular-nums ${
                  isOverLimit
                    ? "font-semibold text-[#B44336]"
                    : charCount > MAX_INPUT_CHARS * 0.9
                      ? "font-medium text-[#9A6324]"
                      : "text-[#6B726D]"
                }`}
              >
                {charCount.toLocaleString()} / {MAX_INPUT_CHARS.toLocaleString()}{" "}
                characters
              </div>
            </div>
          </div>

          {/* Summary Format Selector */}
          <fieldset className="mt-5">
            <legend className="text-xs font-semibold tracking-wide text-[#4A524C] uppercase">
              Summary Format
            </legend>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
              {MODE_OPTIONS.map((option) => {
                const Icon = option.icon;
                const selected = mode === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setMode(option.value)}
                    disabled={isLoading}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58] ${
                      selected
                        ? "border-[#4E6B58] bg-[#EDF3EE] shadow-2xs"
                        : "border-[#E5E0D7] bg-[#FAF8F4] hover:border-[#CFC9BE] hover:bg-[#F4F0E7]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        selected ? "text-[#4E6B58]" : "text-[#646C66]"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`mt-2 text-xs font-semibold ${
                        selected ? "text-[#1F2421]" : "text-[#343A35]"
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-snug text-[#646C66]">
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Summary Length Selector */}
          <fieldset className="mt-4">
            <legend className="text-xs font-semibold tracking-wide text-[#4A524C] uppercase">
              Summary Length
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2 rounded-xl border border-[#E5E0D7] bg-[#FAF8F4] p-1">
              {LENGTH_OPTIONS.map((option) => {
                const selected = length === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setLength(option.value)}
                    disabled={isLoading}
                    className={`rounded-lg py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58] ${
                      selected
                        ? "bg-white text-[#1F2421] shadow-xs ring-1 ring-[#DDD8CE]"
                        : "text-[#5C645E] hover:text-[#1F2421]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Primary Submit / Stop CTA */}
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading || isOverLimit}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#4E6B58] px-5 py-3 text-sm font-semibold text-[#FAF8F5] shadow-xs transition-all hover:bg-[#405949] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generating Notes...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Generate Summary</span>
                </>
              )}
            </button>

            {isLoading && (
              <button
                type="button"
                onClick={handleStop}
                aria-label="Stop generating"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD8CE] bg-white px-4 py-3 text-sm font-semibold text-[#4A524C] transition-colors hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
              >
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Stop</span>
              </button>
            )}
          </div>
        </div>

        {/* Output panel */}
        <div className="lg:col-span-6">
          <SummaryOutput
            output={output}
            isLoading={isLoading}
            error={error}
            activeMode={activeMode}
            activeLength={activeLength}
            hasInput={text.trim().length > 0}
            onRegenerate={handleGenerate}
            onClearOutput={() => {
              setOutput("");
              setError(null);
            }}
          />
        </div>
      </div>
    </section>
  );
}
