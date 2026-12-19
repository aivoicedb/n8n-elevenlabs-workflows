# AIVoiceDB workflows for n8n and GoHighLevel

> We create and promote some listed voices and may earn rewards from their use.

Voice Library API calls require a paid ElevenLabs plan, including for Infinity voices. Public voice IDs identify voices. API calls use your credentials and may incur charges.

Choose a workflow below. The migration agent checks voice IDs and estimates duration. Speech workflows can generate audio with your account.

## Example migration report

Offline scan of the sample below with [Action v1.1.0](https://github.com/aivoicedb/dec31-audit-action/releases/tag/v1.1.0). Both Default IDs retire December 31, 2026. These are example findings, separate from the published workflows.

| Sample file and line | Retiring voice | Official Infinity replacement |
| --- | --- | --- |
| `workflow-example.json:2` | Brian · `nPczCjzI2devNBz1zQrb` | [Audition Sawyer](https://aivoicedb.com/replace/brian?src=readme-report) · `8dEUmyPMdDdK91vboYih` |
| `workflow-example.json:3` | Sarah · `EXAVITQu4vr4xnSDxMaL` | [Audition Talia](https://aivoicedb.com/replace/sarah?src=readme-report) · `OZ0L6eISlOejga3XjDFt` |

### Check your export before deployment

Save the `workflow-example.json` sample below or use your own export. Run with Node.js 18 or newer.

```sh
npx aivoicedb-audit@1.2.0 workflow-example.json --report html --output ../voice-review.html
```

Open `../voice-review.html` to see matching lines, preview replacement voices and review deployment examples. Exit code `1` means the scan found a match. Use a fresh output filename each time. npm may download the package. Scanning stays local and needs no API key.

[Scan your own exports locally](https://aivoicedb.com/tools/agency-audit?src=readme-report) · [Connect a coding assistant](https://aivoicedb.com/mcp#install)

<details>
<summary>Copy the sample and guarded n8n patch</summary>

Save each example as a local JSON file for scanning only. No credentials are needed. Do not run these fixtures against a provider.

`workflow-example.json`

```json
{"nodes":[
  {"type":"n8n-nodes-base.httpRequest","parameters":{"method":"POST","url":"https://api.elevenlabs.io/v1/text-to-speech/nPczCjzI2devNBz1zQrb"}},
  {"type":"n8n-nodes-base.httpRequest","parameters":{"method":"POST","url":"https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL"}}
]}
```

Apply this RFC 6902 JSON Patch to a copy of `workflow-example.json`. It changes only Brian’s HTTP Request URL. Review Sarah separately. Stop if a test fails.

```json
[
  {"op":"test","path":"/nodes/0/type","value":"n8n-nodes-base.httpRequest"},
  {"op":"test","path":"/nodes/0/parameters/method","value":"POST"},
  {"op":"test","path":"/nodes/0/parameters/url","value":"https://api.elevenlabs.io/v1/text-to-speech/nPczCjzI2devNBz1zQrb"},
  {"op":"replace","path":"/nodes/0/parameters/url","value":"https://api.elevenlabs.io/v1/text-to-speech/8dEUmyPMdDdK91vboYih"}
]
```

Confirm access before deploying. Voice Library API use requires a paid ElevenLabs plan. Review expressions manually.

</details>

## Rehearse the December 31, 2026 migration

Check ElevenLabs Default voice IDs in your n8n exports before the cutoff. Match the IDs exactly, including letter case.

Import the [Dec 31 migration lab](workflows/dec31-migration-lab.json) into n8n, leave it inactive, and choose **Execute workflow**. It runs offline against built-in public fixtures for Brian, Sarah, an already migrated ID, and a manual-review case. Review the guarded URL change previews for HTTP Request nodes. The lab uses no credentials, makes no provider calls, and leaves your workflows unchanged. Check the fixtures locally with `node --test tests/dec31.test.mjs` from the repository root.

Keep credentials and customer data local. Send only public IDs and node indexes to the [public planner](https://aivoicedb.com/api/voice-plan) or the [MCP planner](https://aivoicedb.com/mcp#voice-plan). Review exact matches against a copy of the export. Leave expressions, legacy IDs, and unrecognized values for manual review. Verify voice access in the target account. For callback workflows, see the [offline 8 kHz speech recognition benchmark](https://aivoicedb.com/benchmarks/telephony).

## Try a voice ID audit

Import [voice audit template #24652 from n8n](https://n8n.io/workflows/24652) and select the same OpenAI credential for both chat models. OpenAI API charges may apply.

In private workflow chat, try `Audit voice ID nPczCjzI2devNBz1zQrb.` This example uses only a public voice ID. Keep credentials and customer data out of chat. See the [n8n voice audit guide](https://aivoicedb.com/platforms/n8n#voice-audit) for setup and results.

## Included Workflows

| File | Use Case | Model | Featured Voice Library Pick | Infinity alternative |
| :--- | :--- | :--- | :--- | :--- |
| [`workflows/n8n-elevenlabs-voice-migration-casting-agent.json`](workflows/n8n-elevenlabs-voice-migration-casting-agent.json) | Audit ElevenLabs voice IDs, shortlist voices, and estimate script duration in private n8n chat. Optional authenticated webhook and audit log. | One OpenAI API credential shared by both chat model nodes | Suggestions based on the requested use case | Replacement IDs from the retirement catalog when available |
| [`workflows/n8n-shorts-tim-hook.json`](workflows/n8n-shorts-tim-hook.json) | YouTube Shorts / TikTok / Reels Hook TTS | `eleven_v4` | **Tim Hook** (`apOzcbHULxCnvWfHPd41`, 215 WPM HQ) | **Lawrence** (`ktkP7Nsj67dw2zcplQYt`, replaces Liam) |
| [`workflows/n8n-customer-support-joseph.json`](workflows/n8n-customer-support-joseph.json) | Turn a support intent or short reply into an MP3 through an authenticated webhook | `eleven_flash_v2_5` | **Joseph** (`8fcyCHOzlKDlxh1InJSf`, 177 WPM HQ) | **Eddie** (`l7kNoIfnJKPg7779LI2t`, replaces Eric) |
| [`workflows/n8n-daily-explainer-marcus.json`](workflows/n8n-daily-explainer-marcus.json) | Manually generate an MP3 briefing from up to three unique RSS headlines | `eleven_flash_v2_5` | **Marcus** (`egdQA558M1sKeWXK6DIf`, 206 WPM HQ) | **Caleb** (`AaOhDHYJ1XLZk74lXhdE`, replaces Chris) |
| [`workflows/n8n-comedy-trivia-nathan.json`](workflows/n8n-comedy-trivia-nathan.json) | Comedy, Animation & Gaming Trivia Character Bot | `eleven_v3` | **Nathan** (`g2W4HAjKvdW93AmsjsOx`, 169 WPM) | **Kaelen** (`10NkTYmU7tSz3Kkl3Lex`, replaces Harry) |
| [`gohighlevel/ghl-dec31-safe-receptionist.json`](gohighlevel/ghl-dec31-safe-receptionist.json) | GoHighLevel Voice AI Receptionist Blueprint (National + Southern Home Services) | `eleven_flash_v2_5` | **Joseph** (`8fcyCHOzlKDlxh1InJSf`) / **Colby** (`XXxEgZQUteXm4aqJs5PQ`) / **Wesley** (`L7tnZ2Iaul3XxXEBVYoz`) | **Eddie** (`l7kNoIfnJKPg7779LI2t`) / **Wyatt** (`FrS6cKLB1wg4WYgPa9GW`) |

## Import and test

1. Import a JSON file from [workflows](workflows/) into n8n. Keep the workflow inactive during setup.
2. Follow its setup notes. The migration agent uses an OpenAI credential for both chat models. For speech workflows, configure your own provider credentials in n8n. Keep secrets out of exports.
3. For any webhook, assign an n8n Header Auth credential. Use `X-Workflow-Token` with a fresh random token and configure the caller to send it. Never use a provider API key as the token. Leave optional webhooks disabled unless needed.
4. The [post-call router](workflows/n8n-voice-ai-post-call-receptionist-router.json) also requires `X-Webhook-Secret`. Replace its placeholder with a separate secret and configure the caller to send both headers.
5. Test with synthetic data. Check that missing or incorrect credentials stop the workflow before any paid calls. Review the result before activating it.

### Joseph and Marcus setup

Both workflows use ElevenLabs Flash v2.5. On the HTTP Request node, select an n8n Header Auth credential with the name `xi-api-key` and your ElevenLabs API key as its value. Voice Library API access requires a paid plan. To change voices, edit the voice ID in the Code node.

**Joseph support replies**

1. Assign a separate Header Auth credential to the `support-voice-reply` webhook. Set the header name to `X-Workflow-Token` and use a fresh random token.
2. Start listening for a test event. Send a `POST` request to the webhook's test URL with `X-Workflow-Token`, `Content-Type: application/json` and a body such as `{"intent":"billing"}`.
3. Choose `billing`, `technical`, `appointment`, `general` or `escalation` for a preset reply. For a custom reply, send up to 500 plain-text characters in `text`, such as `{"text":"Your appointment is confirmed."}`. Listen to the returned MP3.

**Marcus RSS briefings**

Set the RSS node URL to a feed whose headlines you have permission to use. Run the workflow manually to turn up to three unique headlines into an MP3. There is no automatic schedule.

## Plan a voice migration

[Download the manual n8n example](workflows/n8n-public-voice-plan.json), import it, and run it manually. It sends a fixed public voice ID and node index to the AIVoiceDB planner and displays proposed changes. It uses no credentials, generates no speech, and leaves your workflows unchanged.

Use the [agency bulk auditor](https://aivoicedb.com/tools/agency-audit) to find retiring IDs in local workflow exports. For an n8n HTTP Request node that uses a retiring ID in its ElevenLabs URL, send a read-only `POST` to `https://aivoicedb.com/api/voice-plan` with `Content-Type: application/json`. This example uses node index zero. Set `node_index` to the position of the matching HTTP Request node in your export.

```json
{"platform":"n8n","source_id":"nPczCjzI2devNBz1zQrb","node_index":0}
```

You can pass the same JSON to `plan_voice_integration` via [AIVoiceDB MCP](https://aivoicedb.com/mcp). Send only public IDs and node positions. Keep workflow exports local.

If a candidate is returned, review `candidates[0].config` for the proposed settings. When the planner matches a retiring ID and returns `candidates[0].patch`, review the RFC 6902 operations against a local copy of the export before applying them. The planner leaves the workflow unchanged. The patch targets the local JSON document. Use the provider's documented body for API requests.

## Audit voice IDs in GitHub Actions

In a GitHub fork with Actions enabled, open **Actions → Audit ElevenLabs voice IDs → Run workflow**. It also runs on pushes to `main` and on pull requests. Cloning locally does not start CI.

The workflow pins [AIVoiceDB v1.1.0](https://github.com/aivoicedb/dec31-audit-action/releases/tag/v1.1.0) and checks JSON exports in `workflows/`, `kits/` and `gohighlevel/`. It skips the migration lab and masks specific historical examples in the runner copy. The scan runs offline without an ElevenLabs key.

Open the run summary for counts and audition links. A match fails the check. Download **voice-migration** under **Artifacts** within one day for Markdown, HTML and JSON with relative paths and line numbers. Review dynamic IDs separately.

## Tools

- [Compare speaking rates and open official preview links](https://aivoicedb.com/voices)
- [Check redacted configs in your browser](https://aivoicedb.com/scanner) or run `npx aivoicedb-audit .` locally.
- [Review the December 31, 2026 migration table](https://aivoicedb.com/dec-31)
- The remote MCP server at `https://aivoicedb.com/mcp` receives tool inputs. Send only public IDs or redacted examples.

## License

[MIT](LICENSE) applies to the templates.

ElevenLabs is a trademark of ElevenLabs, Inc. This independent project is neither sponsored nor endorsed by ElevenLabs.
