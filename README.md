# StudyScribe

**Turn your study material into knowledge.**

StudyScribe is a full-stack AI web application built for college and university students. It transforms lengthy lecture notes, PowerPoint slide text, and textbook excerpts into clear, structured, exam-ready study material using Google's Gemini API and real-time streaming.

---

## Problem Statement

University students often receive dense lecture slides, lengthy notes, and textbook chapters. Manually condensing this material into concise revision sheets and structured exam answers takes hours. StudyScribe automates that preparation while keeping generated notes strictly grounded in the student's own study material.

---

## Key Features

- **Three Exam-Focused Study Modes**
  - **Quick Revision**: Short overview, high-yield main points, important definitions, key facts, and a quick revision checklist.
  - **Detailed Study Notes**: Topic-wise explanations with subheadings, clear definitions, examples supported by the source text, and key takeaways.
  - **Exam-Ready Answer**: Structured introduction, organized headings and subheadings, clear explanations, key points, and a formal conclusion.
- **Adjustable Summary Depth**: Choose between **Short**, **Medium**, and **Detailed** output lengths.
- **Real-Time Streaming**: Progressively renders Markdown output as Gemini generates it via the Vercel AI SDK (`streamText`).
- **Academic Grounding**: System prompts instruct Gemini to preserve technical terms, avoid inventing facts or numbers, and explicitly note when a topic lacks detail in the source.
- **Export & Workflow Controls**: Sample notes loader, live character counter (`20,000` character limit), copy to clipboard, download as `.txt`, regenerate, stop generation, and reset.
- **Privacy-Focused**: Study material is never stored on a server or in a database.

---

## Technology Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI Integration**: Google Gemini API (`gemini-2.5-flash` default, configurable via `GEMINI_MODEL`) via Vercel AI SDK (`ai` & `@ai-sdk/google`)
- **Validation**: Zod
- **Markdown Rendering**: `react-markdown` (safe rendering without raw HTML injection)
- **Icons**: Lucide React
- **Deployment**: Vercel

---

## Project Architecture

```text
├── app/
│   ├── api/
│   │   └── summarize/
│   │       └── route.ts        # POST /api/summarize streaming endpoint
│   ├── globals.css             # Tailwind v4 + editorial study typography
│   ├── layout.tsx              # Root layout, fonts, and metadata
│   └── page.tsx                # Main StudyScribe page
├── components/
│   ├── Footer.tsx              # Branding, tech credits, and copyright
│   ├── Hero.tsx                # Hero section with CTA to summarizer
│   ├── InfoSections.tsx        # How It Works & About sections
│   ├── Navbar.tsx              # Sticky navigation bar with Gemini indicator
│   ├── Summarizer.tsx          # Input workspace, controls, and stream client
│   └── SummaryOutput.tsx       # Markdown output card, states, and actions
├── lib/
│   ├── gemini.ts               # Gemini client config & error mapping
│   ├── prompts.ts              # Mode/length system & user prompt builders
│   ├── sample-notes.ts         # Built-in university lecture sample notes
│   └── validation.ts           # Zod request schema and constants
├── .env.example                # Environment variable template
├── .gitignore                  # Ignores .env.local and secret env files
├── next.config.ts              # Next.js configuration
└── package.json                # Dependencies and npm scripts
```

---

## Installation & Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your Google Gemini API key to `.env.local`:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

- Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).
- `GEMINI_API_KEY` is read **only on the server**—never expose it with `NEXT_PUBLIC_`.
- `GEMINI_MODEL` is optional and defaults to `gemini-2.5-flash`.

### 3. Run Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Useful Commands

```bash
npm run lint       # Run ESLint
npm run build      # Create production build
npm run start      # Start production server
npx tsc --noEmit   # Run TypeScript typechecking
```

---

## Backend API & Streaming Implementation

### `POST /api/summarize`

Located in `app/api/summarize/route.ts`:

1. **JSON Parsing**: Safely parses the request body; returns `400` (`INVALID_JSON`) on malformed JSON.
2. **Zod Validation**: Validates `text`, `mode`, and `length` using `summarizeRequestSchema` (`lib/validation.ts`):
   - Rejects empty or whitespace-only text.
   - Enforces a `20,000`-character maximum.
   - Validates `mode` (`quick-revision` | `detailed-notes` | `exam-ready`) and `length` (`short` | `medium` | `detailed`).
3. **API Key Verification**: Checks `GEMINI_API_KEY` on the server; returns `503` (`MISSING_API_KEY`) with a clear setup message if missing.
4. **Prompt Construction**: Builds a mode- and length-specific system prompt (`lib/prompts.ts`) enforcing academic accuracy and clean Markdown output.
5. **Real-Time Streaming**: Uses `streamText` from `ai` with `createGoogleGenerativeAI` (`@ai-sdk/google`). The route primes the stream until the first text delta or error arrives—ensuring authentication (`401`), quota (`429`), or model (`502`) errors return clean HTTP JSON errors rather than an empty `200` stream—and then streams UTF-8 text chunks progressively to the client.

---

## Validation & Error Handling

StudyScribe handles:

- Empty or whitespace-only input (client + server validation)
- Input exceeding `20,000` characters (live counter + client + server validation)
- Invalid summary mode or length (`400`)
- Malformed JSON payload (`400`)
- Missing `GEMINI_API_KEY` (`503`)
- Gemini authentication failures (`401`)
- Rate limit / quota exhaustion (`429`)
- Network, timeout, or stream interruptions (friendly error banner with **Try Again**)

---

## Testing Checklist

1. **TypeScript & Lint**:
   ```bash
   npx tsc --noEmit
   npm run lint
   ```
2. **Production Build**:
   ```bash
   npm run build
   ```
3. **Manual & API Verification**:
   - Load `http://localhost:3000` and verify desktop and mobile (`375px`) layouts.
   - Submit empty input to confirm inline validation.
   - Click **Sample Notes** and verify the character counter updates.
   - Switch between **Quick Revision**, **Detailed Study Notes**, and **Exam-Ready Answer** and lengths **Short**, **Medium**, **Detailed**.
   - Test **Generate Summary** without `GEMINI_API_KEY` (confirms friendly `503` error) and with a valid `GEMINI_API_KEY` in `.env.local` (confirms real-time streaming output).
   - Test **Copy Result**, **Download as .txt**, **Generate Again**, **Clear Result**, and **Reset**.

---

## Deploying to Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket (`.gitignore` ensures `.env.local` is never committed).
2. Go to [Vercel](https://vercel.com/new) and import your repository.
3. Keep the default **Next.js** framework preset.
4. In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-2.5-flash` (optional)
5. Click **Deploy**. Vercel will run `npm run build` and host both the frontend and the `POST /api/summarize` serverless function.
