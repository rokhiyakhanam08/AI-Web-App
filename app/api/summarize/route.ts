import { streamText } from "ai";
import { createGeminiModel, mapGeminiError } from "@/lib/gemini";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";
import { summarizeRequestSchema } from "@/lib/validation";

export const maxDuration = 60;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      {
        error: "Invalid request format. Please send a valid JSON body.",
        code: "INVALID_JSON",
      },
      { status: 400 }
    );
  }

  const parsed = summarizeRequestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return Response.json(
      {
        error:
          firstIssue?.message ||
          "Invalid request parameters. Please check your input and options.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 }
    );
  }

  const { text, mode, length } = parsed.data;

  let model;
  try {
    ({ model } = createGeminiModel());
  } catch (error) {
    const mapped = mapGeminiError(error);
    return Response.json(
      { error: mapped.message, code: mapped.code },
      { status: mapped.status }
    );
  }

  try {
    const result = streamText({
      model,
      system: buildSystemPrompt(mode, length),
      prompt: buildUserPrompt(text),
      temperature: 0.3,
    });

    const iterator = result.fullStream[Symbol.asyncIterator]();

    // Prime the stream until we see either the first text chunk or an error.
    // This ensures auth/quota/model errors return proper HTTP error codes
    // instead of an empty 200 OK stream.
    let firstTextChunk: string | null = null;

    while (true) {
      const { value, done } = await iterator.next();
      if (done) {
        break;
      }

      if (value.type === "error") {
        const mapped = mapGeminiError(value.error);
        return Response.json(
          { error: mapped.message, code: mapped.code },
          { status: mapped.status }
        );
      }

      if (value.type === "text-delta" && value.text.length > 0) {
        firstTextChunk = value.text;
        break;
      }
    }

    if (firstTextChunk === null) {
      return Response.json(
        {
          error:
            "Gemini returned an empty response. Please try again or adjust your input.",
          code: "EMPTY_RESPONSE",
        },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          controller.enqueue(encoder.encode(firstTextChunk!));

          while (true) {
            const { value, done } = await iterator.next();
            if (done) break;

            if (value.type === "error") {
              const mapped = mapGeminiError(value.error);
              controller.error(new Error(mapped.message));
              return;
            }

            if (value.type === "text-delta" && value.text.length > 0) {
              controller.enqueue(encoder.encode(value.text));
            }
          }

          controller.close();
        } catch (streamError) {
          const mapped = mapGeminiError(streamError);
          controller.error(new Error(mapped.message));
        }
      },
      async cancel() {
        await iterator.return?.();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    return Response.json(
      { error: mapped.message, code: mapped.code },
      { status: mapped.status }
    );
  }
}
