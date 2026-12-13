import { z } from "zod";

export const MAX_INPUT_CHARS = 20_000;

export const SUMMARY_MODES = [
  "quick-revision",
  "detailed-notes",
  "exam-ready",
] as const;

export const SUMMARY_LENGTHS = ["short", "medium", "detailed"] as const;

export type SummaryMode = (typeof SUMMARY_MODES)[number];
export type SummaryLength = (typeof SUMMARY_LENGTHS)[number];

export const summarizeRequestSchema = z.object({
  text: z
    .string({ error: "Study material must be a text string." })
    .refine((val) => val.trim().length > 0, {
      message: "Please paste some study material before generating a summary.",
    })
    .refine((val) => val.length <= MAX_INPUT_CHARS, {
      message: `Study material cannot exceed ${MAX_INPUT_CHARS.toLocaleString()} characters.`,
    }),
  mode: z.enum(SUMMARY_MODES, {
    error:
      "Invalid summary mode. Choose Quick Revision, Detailed Study Notes, or Exam-Ready Answer.",
  }),
  length: z.enum(SUMMARY_LENGTHS, {
    error: "Invalid summary length. Choose Short, Medium, or Detailed.",
  }),
});

export type SummarizeRequest = z.infer<typeof summarizeRequestSchema>;
