# n8n ElevenLabs Workflows & GoHighLevel Voice AI Blueprints (Dec 31, 2026 Safe)

Ready-to-import **n8n** workflow JSON files and a **GoHighLevel (GHL)** AI Receptionist Voice AI blueprint pre-verified against ElevenLabs' **December 31, 2026** retirement of all 19 legacy Default voices (Brian, Liam, Eric, Chris, Harry, Bill, Sarah, George, etc.).

Every template documents **both**:
1. A curated, studio-auditioned paid **ElevenLabs Voice Library** pick (with measured WPM and recommended model settings), and
2. The official **free-tier ElevenLabs Infinity (∞)** fallback ID (so free API keys and open-source forks never break).

## Included Workflows

| File | Use Case | Model | Featured Voice Library Pick | Official Infinity (8) Replacement |
| :--- | :--- | :--- | :--- | :--- |
| [`workflows/n8n-elevenlabs-voice-migration-casting-agent.json`](workflows/n8n-elevenlabs-voice-migration-casting-agent.json) | Audit ElevenLabs voice IDs, shortlist voices, and estimate script duration in private n8n chat. Optional authenticated webhook and audit log. | One OpenAI API credential shared by both chat model nodes | Suggestions based on the requested use case | Replacement IDs from the retirement catalog when available |
| [`workflows/n8n-shorts-tim-hook.json`](workflows/n8n-shorts-tim-hook.json) | YouTube Shorts / TikTok / Reels Hook TTS | `eleven_v4` | **Tim Hook** (`apOzcbHULxCnvWfHPd41`, 215 WPM HQ) | **Lawrence** (`ktkP7Nsj67dw2zcplQYt`, replaces Liam) |
| [`workflows/n8n-customer-support-joseph.json`](workflows/n8n-customer-support-joseph.json) | Customer Support & IVR Webhook-to-MP3 | `eleven_flash_v2_5` | **Joseph** (`8fcyCHOzlKDlxh1InJSf`, 177 WPM HQ) | **Eddie** (`l7kNoIfnJKPg7779LI2t`, replaces Eric) |
| [`workflows/n8n-daily-explainer-marcus.json`](workflows/n8n-daily-explainer-marcus.json) | Scheduled Daily Tech / Finance Explainer Audio | `eleven_v4` | **Marcus** (`egdQA558M1sKeWXK6DIf`, 206 WPM HQ) | **Caleb** (`AaOhDHYJ1XLZk74lXhdE`, replaces Chris) |
| [`workflows/n8n-comedy-trivia-nathan.json`](workflows/n8n-comedy-trivia-nathan.json) | Comedy, Animation & Gaming Trivia Character Bot | `eleven_v3` | **Nathan** (`g2W4HAjKvdW93AmsjsOx`, 169 WPM) | **Kaelen** (`10NkTYmU7tSz3Kkl3Lex`, replaces Harry) |
| [`gohighlevel/ghl-dec31-safe-receptionist.json`](gohighlevel/ghl-dec31-safe-receptionist.json) | GoHighLevel Voice AI Receptionist Blueprint (National + Southern Home Services) | `eleven_flash_v2_5` | **Joseph** (`8fcyCHOzlKDlxh1InJSf`) / **Colby** (`XXxEgZQUteXm4aqJs5PQ`) / **Wesley** (`L7tnZ2Iaul3XxXEBVYoz`) | **Eddie** (`l7kNoIfnJKPg7779LI2t`) / **Wyatt** (`FrS6cKLB1wg4WYgPa9GW`) |

## Quick Import into n8n

1. Download any `.json` file from [`workflows/`](workflows/).
2. In n8n, open **Workflows → Import from File** (or paste the JSON directly onto the canvas).
3. Set `ELEVENLABS_API_KEY` in your n8n environment variables (or swap the `xi-api-key` header for an n8n Header Auth credential).
4. Optional: set `ELEVENLABS_VOICE_ID` to override the voice ID without editing nodes (for example, to switch to the Official Infinity (8) Replacement ID listed in the Sticky Note).
5. Click **Execute Workflow** to generate binary MP3 audio.

## Audit Existing n8n Workflows for Retiring Dec 31 Voice IDs

- **Browser scanner (no install):** https://aivoicedb.com/scanner
- **CLI scanner:** `npx aivoicedb-audit .`
- **Audition all voices & measure script WPM:** https://aivoicedb.com/voices
- **Complete 19-voice Dec 31 migration table:** https://aivoicedb.com/dec-31
- **Zero-key MCP Server (Claude Code / Cursor / VS Code):** `https://aivoicedb.com/mcp`

## License

MIT — see [LICENSE](LICENSE).
