# Meeting minutes website

A public website anyone can open in Chrome or Edge, with no Claude account needed.
You record a meeting (Urdu or English) or paste a transcript, and Claude writes
proper minutes in English, Roman Urdu, or both.

- `public/index.html`: the page people use (recording happens in their browser)
- `public/ard-logo.png`, `public/ard-icon.png`: ARD Developers logo and tab icon
- `api/romanize.js`: converts Urdu speech to Roman Urdu while you record with the mic (English stays English)
- `api/transcribe.js`: "Record call audio" (laptop): sends the meeting's sound plus your mic to Google Gemini every 30 seconds
- `api/minutes.js`: sends the transcript to Claude and returns the minutes
- `lib/auth.js`: the shared password check
- Your API keys stay hidden on the server, and a password stops strangers from using up your credit

## What you need

1. **Anthropic API account**: sign up at https://console.anthropic.com, add billing,
   then go to *API Keys → Create key*. Copy the key (starts with `sk-ant-`).
   This is separate from your claude.ai subscription.
2. **Gemini API key** (for "Record call audio"): https://aistudio.google.com → *Get API key*.
   Turn on billing for it, so Google does not use your meeting audio to improve its products.
3. **GitHub account** (free): https://github.com
4. **Vercel account** (free): https://vercel.com, sign up with GitHub

## Put it online (about 10 minutes, no coding)

1. On GitHub, create a repository and click **uploading an existing file**. Drag in everything from this
   folder (`api`, `lib`, `public`, `package.json`, `vercel.json`, `README.md`). Click **Commit changes**.
2. On Vercel, click **Add New → Project**, pick that repository, click **Import**.
3. Before clicking Deploy, open **Environment Variables** and add:
   - `ANTHROPIC_API_KEY` = your `sk-ant-...` key
   - `APP_PASSWORD` = a password you choose (share it only with people who should use the site)
   - `GEMINI_API_KEY` = your Gemini key
   - optional `GEMINI_MODEL` = a different Gemini model code (default `gemini-4-hydrogen`)
4. Click **Deploy**. After a minute you get a link like `https://meeting-minutes-xyz.vercel.app`.

Share that link and the password. To use your own domain, go to the project's **Settings → Domains** in Vercel.

## Using it

1. Fill in meeting details and the access password.
2. Record, or paste a transcript (Google Meet, Zoom, WhatsApp).
3. Press **Make minutes**, then download or copy.

**In-person meetings (gold button):** uses the browser's speech recognition through the microphone.
With *Urdu + English (auto)*, English stays English and Urdu is converted to Roman Urdu by Claude.
Tap attendee names to mark who is speaking. Works on laptops and Android (Chrome); iPhone is unreliable.

**Online meetings, headphones OK (Record call audio):** laptop Chrome or Edge only. Choose the meeting tab
(Google Meet, Zoom web, Teams web) and tick **Share tab audio**. For the Zoom or Teams desktop app, share
your **entire screen** and tick **Share system audio**. The call sound and your mic are mixed and Gemini
transcribes each 30-second part: English as English, Urdu as Roman Urdu, speakers marked.

## Cost

- Minutes: one Claude Opus 5.5 request per meeting, roughly US$0.10 to $0.40 (more for both languages).
- Live Roman Urdu conversion (mic recording): roughly US$0.10 to $0.20 per hour.
- Call audio with Gemini: a few cents to about US$0.30 per hour, depending on the model.

Check usage and set spend limits in the Anthropic console and Google AI Studio.

## Changing a password or key

Vercel → your project → **Settings → Environment Variables** → edit → then
**Deployments → ⋯ → Redeploy** so the change takes effect.
