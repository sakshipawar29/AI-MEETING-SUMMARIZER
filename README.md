# AI Meeting Summarizer & Sharer (Express + Groq)

A minimal, functional full‑stack app that:
- Accepts a meeting transcript (upload .txt or paste text).
- Accepts a custom instruction (prompt).
- Generates a structured AI summary (markdown‑style) using Groq's Llama 3.3 70B Versatile.
- Lets you edit the summary inline.
- Shares the edited summary via email (SMTP/).

## Tech Stack
- **Backend:** Node.js, Express, Groq SDK, Nodemailer
- **Frontend:** Vanilla HTML/CSS/JS (served by Express)
- **Email:** SMTP via Mailtrap 


## Local Setup

```bash
git clone <your_repo_url> ai-meeting-summarizer
cd ai-meeting-summarizer
npm install
cp .env.example .env
# Fill in GROQ_API_KEY and SMTP settings
npm run dev
# Open http://localhost:8080
```

## Environment
- `GROQ_API_KEY` – from https://console.groq.com (create an API key).
- For email (choose one):
  - **Mailtrap** (free testing): `SMTP_HOST=sandbox.smtp.mailtrap.io`, `SMTP_PORT=587` + your credentials
  - **Gmail**: enable 2FA → create an **App password**, set `SMTP_USER` and `SMTP_PASS`

## API

**POST /api/summarize**  
Body: `{ transcript: string, instruction?: string }`  
Returns: `{ summary, model }`

**POST /api/email**  
Body: `{ to: string (comma separated), subject?: string, summary: string, cc?: string, bcc?: string }`  
Returns: `{ ok: true, messageId }`


## Notes
- Model: `llama-3.3-70b-versatile` (fast + capable). Feel free to switch to `llama-3.1-8b-instant` for cheaper/faster drafts.
- The summary appears in a content‑editable box so you can tweak wording before sending.
- The **Download .md** button saves the current summary as `summary.md`.
- For PDFs or audio → transcript → paste the text here (this project is text‑only by design).

