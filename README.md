# Tulip

**Short voice checks to help clinicians see how a Parkinson’s medication dose is working between visits.**

[Open the live demo](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/record/) · [Try with sample readings](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/demo/) · [Run locally](#run-locally)

![Tulip’s patient view beside the clinician dashboard, with three sample voice checks around a 7:00 am dose](docs/tulip-dose-timeline.jpg)

*The published demo with three sample readings for a fictional patient. The chart marks the dose, the readings, and the estimated wearing-off time.*

## Why we built it

A clinic visit captures how someone with Parkinson’s feels at one point in the day. It can miss when a levodopa dose starts to help or when symptoms return before the next pill. Recalling that timing later can be difficult.

Tulip gives patients a short, spoken check before and after a dose. The clinician sees the pill and the voice readings on one timeline, with the patient’s own stiffness ratings alongside them.

## Try one morning

| Demo time | What you do | What appears on the dashboard |
| --- | --- | --- |
| **6:45 am** | Start the morning voice check. Follow Tulip’s prompts to hold “aaah,” repeat “pa-ta-ka” as fast and clearly as you can, and say or tap a stiffness rating. | The first voice score and stiffness rating. |
| **7:00 am** | Click **Log 7:00 am pill**. | The dose marker. |
| **8:00 am** | Start the next voice check and repeat the tasks. | The post-dose reading beside the first one. |
| **10:15 am** | Finish the last voice check. | All three readings and an estimate of when the effect started and faded, if the readings support one. |

The **live demo** keeps the patient and clinician views side by side. Each check starts when you click its button. Allow microphone access. After the spoken cue and three-second countdown, speak when the ring says **Start**. Pause when you finish. The demo clock jumps between checks in the scenario. You provide the voice input each time.

To try the whole timeline without a microphone, open the [sample demo](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/demo/). Press **Q** at **Morning check**, click **I took my pill**, then press **Q** at both **Peak check** and **Wearing off**. The dashboard labels those readings as simulated.

## How it works

1. **ElevenLabs leads the interaction.** It asks for each speech task and calls a client tool to start the exercise. Tulip plays a spoken cue, counts down three seconds, and waits for speech. A short pause ends the recording.
2. **The browser measures the voice.** Web Audio captures the task input. Tulip measures loudness, syllable rate, voice clarity, and pitch steadiness. The agent’s microphone is muted while the browser measures the two exercises.
3. **The dashboard builds the timeline.** Tulip scores the measurements against a reference baseline. It uses crossings of the demo’s ON threshold to estimate onset and wearing-off between readings. When the readings show an inconclusive pattern, the live summary shows the measurements.

The browser handles the acoustic analysis and keeps the day’s readings in page memory. ElevenLabs handles the spoken interaction through a signed session. The Worker requests that session using the server-side API key.

## Run locally

Use **Node.js 22.9 or later**. The build uses Node and the bundled ElevenLabs SDK.

```bash
git clone https://github.com/13shreyansh/tulip-parkinsons.git
cd tulip-parkinsons
npm run dev
```

Open [the local recording view](http://127.0.0.1:4321/record/) or [the sample demo](http://127.0.0.1:4321/demo/). The sample flow works without API keys. Set `PORT` to use a different local port.

### Connect your own ElevenLabs agent

1. Open `/demo/` → **Presenter setup** → **Copy agent setup**. Use the prompt in your ElevenLabs agent and define its dynamic variables `patient_name`, `time_now`, `check_type`, and `next_dose_time`.
2. Configure the client tools below with **Wait for response** enabled.
3. Set these values in a local `.env` file and restart the server.

```dotenv
ELEVENLABS_API_KEY=your_api_key
ELEVENLABS_AGENT_ID=your_agent_id
```

| Client tool | Arguments | What it does |
| --- | --- | --- |
| `run_voice_task` | `task` as `aaah` or `pataka` | Waits for input and measures the requested recording. |
| `record_stiffness` | `level` as an integer from 1 to 5 | Saves the rating and completes the check after both recordings. |
| `log_dose` | None | Logs an eligible dose after spoken confirmation. |
| `finish_check` | None | Reports whether both recordings and the rating are complete. |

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
