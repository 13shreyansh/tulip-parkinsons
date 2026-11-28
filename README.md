# Tulip

**Short voice checks to help clinicians see how a Parkinson’s medication dose is working between visits.**

[Open the live demo](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/demo/) · [View the completed sample graph](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/demo/?view=sample-summary) · [Run locally](#run-locally)

![Tulip’s patient view beside the clinician dashboard, with three sample voice checks around a 7:00 am dose](docs/tulip-dose-timeline.jpg)

*The morning portion of the demo with three sample readings for a fictional patient. The chart marks the dose, the readings, and the estimated wearing-off time.*

## Why we built it

A clinic visit captures how someone with Parkinson’s feels at one point in the day. It can miss when a levodopa dose starts to help or when symptoms return before the next pill. Recalling that timing later can be difficult.

Tulip gives patients a short, spoken check before and after a dose. The clinician sees the pill and the voice readings on one timeline, with the patient’s own stiffness ratings alongside them.

## Try one morning

| Demo time | What you do | What appears on the dashboard |
| --- | --- | --- |
| **6:45 am** | Choose **Start my check** for the microphone or **Add morning sample** for an example reading. In the live check, hold “aaah,” repeat “pa-ta-ka” as fast and clearly as you can, and say or tap a stiffness rating. | The first voice score and stiffness rating. |
| **7:00 am** | Click **Log 7:00 am pill**. | The dose marker. |
| **8:00 am** | Click **Add 8:00 am sample**. | An illustrative peak reading beside the morning result. |
| **10:15 am** | Click **Add 10:15 am sample**. | A second sample, an example wearing-off estimate, and the example ON interval. |

The **live demo** keeps the patient and clinician views side by side. The follow-up checks add labeled sample readings. To use the microphone for the morning check, choose **Start my check** and allow microphone access. Listen to each instruction, wait for the three-second countdown and **Go**, then speak. Pause when you finish. The demo clock jumps to the time of each dose and check.

To try the full day without a microphone, click **Add morning sample** and follow the buttons through the 7:00 am, 11:00 am, 3:00 pm and 7:00 pm doses. Each dose has a peak sample and a wearing-off sample. **View graph** brings the chart into view after the first dose cycle. After the 10:15 pm sample, the chart shows all four doses and nine labeled sample readings.

## How it works

1. **Tulip leads each exercise with an ElevenLabs voice.** One instruction is followed by a three-second countdown and a spoken “Go.” A pause ends the recording. The conversational agent joins after both exercises to collect the stiffness rating.
2. **The browser measures the voice.** Web Audio captures the task input. Tulip measures loudness, syllable rate, voice clarity, and pitch steadiness. The browser measures both exercises before opening the conversational session.
3. **The dashboard builds the timeline.** Tulip scores the measurements against a reference baseline. It uses crossings of the demo’s ON threshold to estimate onset and wearing-off between readings. The recording view labels the sample-based interval as an example. When onset is unclear, it measures the interval from the first post-dose ON sample to estimated wearing off.

The browser handles the acoustic analysis and keeps the day’s readings in page memory. ElevenLabs handles the spoken interaction through a signed session. The Worker requests that session using the server-side API key.

## Run locally

Use **Node.js 22.9 or later**. The build uses Node and the bundled ElevenLabs SDK.

```bash
git clone https://github.com/13shreyansh/tulip-parkinsons.git
cd tulip-parkinsons
npm run dev
```

Open [the local live demo](http://127.0.0.1:4321/demo/) or [the completed sample graph](http://127.0.0.1:4321/demo/?view=sample-summary). The sample flow works without API keys. Set `PORT` to use a different local port.

### Connect your own ElevenLabs agent

1. Open `/demo/?view=presenter` → **Presenter setup** → **Copy agent setup**. Set the agent’s first message to “How stiff do you feel, from one to five?” and use the rating prompt from the setup panel.
2. Configure the client tools below with **Wait for response** enabled.
3. Set these values in a local `.env` file and restart the server.

```dotenv
ELEVENLABS_API_KEY=your_api_key
ELEVENLABS_AGENT_ID=your_agent_id
```

| Client tool | Arguments | What it does |
| --- | --- | --- |
| `record_stiffness` | `level` as an integer from 1 to 5 | Saves the rating and completes the check after both recordings. |
| `log_dose` | None | Logs an eligible dose after spoken confirmation. |

The local `.env` file is gitignored. For deployment, keep the key in the host’s runtime secret store. The `/api/agent-session?probe=1` endpoint reports whether the server has an agent ID configured.

### Source map

| File | Responsibility |
| --- | --- |
| [`public/index.html`](public/index.html) | Project overview |
| [`public/demo/index.html`](public/demo/index.html) | Patient flow, voice measurements, recording controls, and clinician dashboard |
| [`worker.js`](worker.js) | Routes and the signed ElevenLabs session endpoint |
| [`build.mjs`](build.mjs) | Packages the site, countdown cue, and vendored SDK into `dist/server/index.js` via `npm run build` |
| [`dev.mjs`](dev.mjs) | Serves the Worker locally |

## Scope

Tulip was built for the **AI Voice Hackathon · Best Use of ElevenLabs** track. The demo uses a fictional patient, an illustrative medication schedule, and heuristic scores. The timing estimates are a prototype for clinician review and lack clinical validation.
