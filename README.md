# Tulip

Tulip is an AI Voice Hackathon prototype for people with Parkinson’s and their clinicians. An ElevenLabs agent guides a sustained vowel, a repeated-syllable exercise, and a stiffness rating. The browser measures the recordings and plots the voice scores around a dose.

- [Live recording view](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/record/)
- [Project overview](https://tulip-parkinsons.shreyanshagarwal134.chatgpt.site/)

## Run locally

Use Node.js 22.9 or newer. Run **npm run dev** and open **http://127.0.0.1:4321/record/**. The recording view waits for the user to start each check and needs microphone permission.

To use your own ElevenLabs agent, put **ELEVENLABS_API_KEY** and **ELEVENLABS_AGENT_ID** in a local **.env** file. Configure the client tools shown in the **Presenter setup** panel on **/demo/**. The signed session route keeps the API key server-side. When the agent is unavailable, the check can continue with visual prompts.

**npm run build** creates the Worker bundle at **dist/server/index.js**. The landing page and demo live under **public/**. The original demo at **/demo/** also supports sample checks with **Q**.

The recording view uses a fictional patient and jumps the demo clock. Its readings come from the microphone. The medication timeline is illustrative and uses a demo baseline.
