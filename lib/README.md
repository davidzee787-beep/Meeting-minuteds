# Meeting minutes website

A public website anyone can open in Chrome or Edge, with no Claude account needed.
You record a meeting (Urdu or English) or paste a transcript, and Claude writes
proper minutes in English, Roman Urdu, or both.

- `public/index.html`: the page people use (recording happens in their browser)
- `api/romanize.js`: converts Urdu speech to Roman Urdu while you record (English stays English)
- `lib/auth.js`: the shared password check
- `api/minutes.js`: a small server function that sends the transcript to Claude
  with **your** API key, which stays hidden on the server
- A password stops strangers from using up your API credit

## What you need

1. **Anthropic API account**: sign up at https://console.anthropic.com, add billing,
   then go to *API Keys → Create key*. Copy the key (starts with `sk-ant-`).
   This is separate from your claude.ai subscription.
2. **GitHub account** (free): https://github.com
3. **Vercel account** (free): https://vercel.com, sign up with GitHub

## Put it online (about 10 minutes, no coding)

1. On GitHub, click **New repository**, name it `meeting-minutes`, make it **Private**, create it.
2. Click **uploading an existing file** and drag in everything from this folder
   (`public`, `api`, `package.json`, `vercel.json`, `README.md`). Click **Commit changes**.
3. On Vercel, click **Add New → Project**, pick the `meeting-minutes` repository, click **Import**.
4. Before clicking Deploy, open **Environment Variables** and add two:
   - `ANTHROPIC_API_KEY` = your `sk-ant-...` key
   - `APP_PASSWORD` = a password you choose (share it only with people who should use the site)
5. Click **Deploy**. After a minute you get a link like `https://meeting-minutes-xyz.vercel.app`.

Share that link and the password. To use your own domain (for example `minutes.kyvera.io`),
go to the project's **Settings → Domains** in Vercel.

## Using it

1. Fill in meeting details and the access password.
2. Press the gold button to record, and press it again when the meeting ends. Or paste a transcript
   (Google Meet: Activities → Transcripts, Zoom, WhatsApp).
3. Claude writes the minutes automatically when you stop (untick the box to check the transcript first,
   then press **Make minutes**). Download or copy them.

Only Claude is used, plus the browser's own speech recognition for listening (built into Chrome and Edge,
and Chrome on Android; no extra key). With *Urdu + English (auto)*, English stays English and Claude turns
the Urdu into Roman Urdu a few seconds after it is spoken.

- **In person:** put the laptop or phone in the middle of the table; keep the screen on.
- **Online:** use laptop speakers, not headphones, so the microphone hears the others; or paste the
  meeting's own transcript.
- It does not tell voices apart: tap attendee names to mark who is speaking, or paste a Google Meet
  transcript, which has names.

## Cost

Each meeting is one Claude Opus 5.5 request. A one-hour meeting is roughly
10,000 words in and a few thousand words out, so roughly US$0.10 to $0.40
per meeting (more if you choose both languages). Check *Usage* in the Anthropic console. You can set a monthly
spend limit there too.

## Changing the password or key

Vercel → your project → **Settings → Environment Variables** → edit → then
**Deployments → ⋯ → Redeploy** so the change takes effect.
