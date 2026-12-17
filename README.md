<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/icon-dark.png">
    <img src="docs/brand/icon.png" width="104" height="104" alt="BayesChat app icon">
  </picture>
</p>

<h1 align="center">BayesChat</h1>

<p align="center"><b>Private iOS AI chat: BYOK, MCP, memory and presets — all on your device.</b></p>

<p align="center">
  <img src="docs/badges/ios.svg" alt="iOS 17 or later">
  <img src="docs/badges/device.svg" alt="Runs on iPhone and iPad">
  <img src="docs/badges/languages.svg" alt="22 languages">
  <img src="docs/badges/pro.svg" alt="Pro is a one-time $14.99 purchase">
  <img src="docs/badges/version.svg" alt="Version 1.1.7, build 55">
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6777948055"><img src="docs/brand/app-store.svg" height="40" alt="Download on the App Store"></a>
  &nbsp;&nbsp;
  <a href="https://bayeschat.xyz"><img src="docs/badges/website.svg" height="40" alt="bayeschat.xyz"></a>
  &nbsp;&nbsp;
  <a href="https://discord.com/invite/6sQVmYzUaP"><img src="docs/badges/discord.svg" height="40" alt="Join the Discord"></a>
  &nbsp;&nbsp;
  <a href="https://x.com/bayeschat"><img src="docs/badges/x.svg" height="40" alt="@bayeschat on X"></a>
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6777948055">
    <img src="docs/brand/hero-3x2.webp" width="860" height="573" alt="BayesChat on iPhone, a folded iPhone Duo and an iPad: a Golden Gate photo answer with two MCP tool calls, the Chat Preset picker, and a Patagonia conversation beside the iPad's conversation list">
  </a>
</p>

<p align="center">
  <a href="https://fan3cn.github.io/bayeschat/"><img src="docs/badges/demo.svg" height="40" alt="Watch the demo"></a>
</p>

<p align="center"><sub>88 seconds of the app, played live in the browser. No video file, nothing to download.</sub></p>

<p align="center">
  <a href="docs/"><code>Docs</code></a> &nbsp;
  <a href="#screenshots"><code>Screenshots</code></a> &nbsp;
  <a href="CHANGELOG.md"><code>Changelog</code></a> &nbsp;
  <a href="release-notes/"><code>Release Notes</code></a> &nbsp;
  <a href="PROVIDERS.md"><code>Providers</code></a> &nbsp;
  <a href="#support"><code>Support</code></a> &nbsp;
  <a href="README.zh-CN.md"><code>简体中文</code></a>
</p>

**The official BayesChat repo** — news, docs and a changelog for every release.

**Providers can be listed in BayesChat from this repo.** The built-in provider
list is a public catalogue: if your endpoint speaks OpenAI Chat Completions or
Anthropic Messages, one pull request adds it to the app's *Choose Provider* list
— no App Store release, no code. See [`PROVIDERS.md`](PROVIDERS.md) for the rules
and the submission steps (BayesChat 1.1.7 or later).

---

## Screenshots

<p align="center">
  <img src="docs/screenshots/iphone-02-calendar.webp" width="240" alt="A chat on iPhone listing this week's events in a table, and a Change in Calendar? sheet offering to move Team building to Thu 17 Dec, with a correction field and Don't change / Proceed">
  <img src="docs/screenshots/iphone-03-asks-first.webp" width="240" alt="An ask_user form on iPhone with three questions — which Thursday, all day or a time, which calendar — each with chips and a Skip option, under a two-tool work trace">
  <img src="docs/screenshots/iphone-04-cited-answer.webp" width="240" alt="A web-search answer on iPhone about Lufthansa carry-on rules with numbered citation markers, above a Sources sheet listing three lufthansa.com pages">
</p>

<p align="center">
  <img src="docs/screenshots/iphone-05-any-model.webp" width="240" alt="The Choose Provider sheet on iPhone: OpenAI Compatible, OpenAI, Anthropic, Google Gemini, OpenRouter, Mistral, xAI, Groq, DeepSeek, Together AI and Fireworks AI, each with its own base URL">
  <img src="docs/screenshots/iphone-06-chat-preset.webp" width="240" alt="The new-chat screen on iPhone with Chat Preset chips — Daily Talk, Stock Analyst, Email Polish and Fact Check — above starter questions and a composer set to Stock Analyst and auto/deepseek-v4-pro">
  <img src="docs/screenshots/iphone-07-memory.webp" width="240" alt="Two iPhone screens: a Remembered capsule over a loan-payment answer in the composer, and the Memory list with Enable Memory on and two saved entries marked Yours, 2 of 100 used">
</p>

<p align="center">
  <img src="docs/screenshots/iphone-08-background.webp" width="240" alt="The iPhone lock screen while BayesChat keeps working: a reply still running in the Dynamic Island and the matching Live Activity notification below">
  <img src="docs/screenshots/iphone-09-controls.webp" width="240" alt="Two iPhone parameter screens: the reasoning levels — Auto, Off, Low, High, Max — and session parameters with temperature, top P and the send-parameters switch">
  <img src="docs/screenshots/iphone-10-rendering.webp" width="240" alt="A streamed answer about gradient descent on iPhone: LaTeX display equations, bold section headings, a bullet list and a 83.8 tok/s row under the reply">
</p>

---

## BYOK: any provider, local or cloud

Point BayesChat at whatever you already pay for, and manage it from one place.
Nothing is hardcoded — if an endpoint speaks a supported protocol, it works.

- **OpenAI** (Chat Completions and the Responses API), **Anthropic** (Messages),
  **Google Gemini**, **OpenRouter**, plus any **OpenAI-compatible** endpoint
- **Custom base URLs**, with the protocol detected from the URL you paste
- **Local runtimes** — Ollama, LM Studio, llama.cpp server — including Ollama's
  own `keep_alive` handling so your model stays warm between turns
- **Per-provider custom headers**, with `{session_id}` and `{model_id}` placeholders.
  This is what makes multi-protocol gateways usable: point a provider at OpenCode Go
  (`https://opencode.ai/zen/go/v1`) or OpenCode Zen (`https://opencode.ai/zen/v1`), add
  `x-opencode-session: {session_id}` once, and every conversation gets its own stable
  session id. Each model on that gateway is then routed to the protocol it actually
  speaks — Chat Completions, Anthropic Messages or OpenAI Responses — instead of one
  wire format being forced on the whole endpoint.
- **Live model lists** — the picker shows what your key can actually call, not a
  hardcoded table
- Keys live in the **Keychain**, never in plain files

## Add your provider

The list behind *Choose Provider* is a public catalogue, not a build-time
constant: one pull request adds a row (and a mark), and it reaches people who
already have the app — no App Store release.

- [`PROVIDERS.md`](PROVIDERS.md) is the contract: the file format, the logo
  rules, and what cannot be expressed as data.
- Run `node scripts/check-providers.mjs` before opening the pull request; CI runs
  the same check.
- Requires **BayesChat 1.1.7 or later**. Older builds ship their own copy of the
  list and never download it, so a newly added provider will not appear there.

[Open a pull request →](https://github.com/fan3cn/bayeschat/compare)

## MCP: Plug in your AI into the real world

Most MCP tooling stops at the desktop. BayesChat connects to **remote MCP servers
over Streamable HTTP** and runs their tools inside the conversation.

- Add a server, choose **bearer token** or **custom headers**, then **Validate &
  Fetch Tools** — you see the connection succeed and the tool list arrive
- **Toggle tools individually**, so a server can expose twenty and the model only
  gets the three you want
- Every call renders **inline** with its arguments, latency, token delta and
  result — expandable, copyable, cancellable
- **Concurrent calls** within a round instead of a queue, **retry in place** when
  one fails, and a **Continue** prompt when a model stops after calling tools
  without writing its final answer
- Long tool output is truncated intelligently instead of blowing out the context

> iOS cannot spawn child processes, so **stdio servers don't apply**. Remote HTTP
> servers do — and that's the whole design.

## Chat Presets: saved configuration, one tap to switch

A preset is not a saved prompt. It's the entire configuration for one kind of
task, switched in one tap.

- **Save the prompt, model, parameters, memory and tools as one reusable preset, then
  switch presets in a single tap** — Translator to Research changes everything above
  at once, not just the words of the prompt.
- Prompt variables such as `{{current_date}}`, `{{current_time}}`, `{{current_weekday}}`,
  `{{current_datetime}}`, `{{timezone}}` and `{{model_id}}` are resolved at send time.
- A preset can inherit your global parameters or override them individually.
- Each preset has its own icon and description; one can be marked as the default.
- The composer only shows the parameters that differ from the defaults, so a tuned
  preset looks different at a glance.

## Memory: AI remembers you across chats

Memory is not a black box that quietly rewrites your prompt.

- Learned from your conversations, then **merged under explicit capacity and
  protection rules** instead of blindly appended
- Every entry is **visible, editable and deletable** — you can fix what it got
  wrong, or delete a single fact without wiping everything
- Shown as a **pill in the composer** so you always know whether memory is active
  for this conversation
- Settles **inside the same run as the answer**, so a finished reply means the
  memory is finished too

## Background tasks: leave the app, nothing stops

Long answers and multi-step tool runs **keep going after you send the app to the
background**, with progress on the **Lock Screen and in the Dynamic Island** —
including a cancel control.

- Built on iOS 26's continued-processing API, so the network stays alive instead
  of being suspended
- **Live Activity** shows what's running and how far along it is
- **Opt-in notification** when it finishes; tapping it opens the conversation
  that finished
- Conversation title and memory updates are finished **inside the same background
  run**, so nothing is half-written when you come back
- On older iOS versions the app falls back to the normal background grace period

## Built-in tools: sixteen that need no key and no server

MCP is the tools you bring. These are the ones already in the app — **no API key,
no server to add, no account**, switched on per family in the same picker as your
MCP servers, so both can be running in one conversation.

- **Web Search** asks Exa first and keeps Bing and DuckDuckGo behind it. Exa's
  endpoint needs no key and answers with whole passages from the page, not the one
  snippet a result list chose to show
- **Read Page** opens the pages a search named or you linked, reads the text a
  person would see, and reads PDFs on the device. A long page is read in windows,
  so the answer is not stuck to its first screen
- **Ask You** lets the model stop mid-answer and put up to four questions on a
  card — options to pick or a field to type in — then carry on in the same turn
  with what you chose
- **Calendar** and **Reminders** read this iPhone's own events, lists and what is
  due, and can write: a card shows the event or task, its hours, its list and its
  account before anything is stored
- **Location**, **Places** and **Travel Time** answer from the phone's own map
  data, so "how long to the airport" comes back as a duration and a distance
- Settings carries one policy for the writes: ask every time, only before a
  deletion, or bypass and write without asking

> **Web Search and Read Page are the only two that leave the device.** Calendar,
> Reminders, Location, Places, Travel Time and Ask You read this iPhone and send
> nothing anywhere. A page this phone cannot read may be handed to Exa, but that
> switch is **off until you turn it on**.

## Citations: an answer that names the page it used

A reply that leans on the web says so, sentence by sentence.

- A small number sits after each sentence that rests on a page, and the row under
  the answer lists every page it read — the site's initial, its title and a line
  of what it said
- **Tapping a number opens that page**, and tapping the row lists them all in the
  same order the answer cites them, so a number in a sentence and a number in the
  list are the same page
- It works for **any tool that returns pages**, not only one declared to be a
  search engine: Exa, Tavily, Brave, AnySearch and a server you added later all
  report their pages the same way
- **An address the model wrote from memory is never marked** — a sentence can be
  left without a number, but never given one that points somewhere the answer
  never read
- One switch under Settings › Chat turns the marks on or off, and storage is the
  same either way: the sources are recorded whether or not they are drawn

## Compact: fold a long conversation without losing it

Context fills up. Compact is the answer that is not "start a new chat".

- **Compact in the + menu** folds the conversation into one summary and leaves a
  rule where it happened, stating what the fold was worth — 123K into 22K, say
- The summary is sent as **its own block in front of your prompt**, and everything
  after the cut goes as it was written
- It **runs only when you ask**, never automatically, and never mid-reply
- Long-running threads keep their opening, their decisions and the shape of the
  work, instead of the model forgetting the middle of a months-long chat

## iCloud sync and backup: your keys and your chats, on your devices

Two switches, both off until asked for, and both leave your data on accounts you
own rather than one we run.

- **Key Sync** carries the provider keys and MCP tokens you typed to your other
  devices signed in with the same Apple ID, through iCloud Keychain. Turning it
  off **takes the shared copy back out** of iCloud instead of leaving it there
- A backup is **one encrypted file in your own iCloud Drive**, one per device,
  holding the chats, their photos at full resolution and the settings
- It is locked to your iCloud Keychain by default, so it opens on your own devices
  **without a password**; a manual export can be protected by a password instead,
  so it opens anywhere
- The file is **checked item by item before it is trusted**, and the restore screen
  says when it was taken, on which device and what it holds, before anything is
  replaced — merged or replacing everything, your choice
- Restoring is **not** gated: a backup written during a trial, or after a plan
  lapsed, is still restorable, because the file is your data

## Smart titles: named for the conversation, not the first question

- Titles arrive **once a conversation has fallen quiet**, so a name describes the
  topic it settled on rather than the question that opened it
- Naming reads a **budgeted slice** — your first message, a summary and your last
  few — so a long conversation costs no more to name than a short one
- It runs on **a model of your choosing**, set once under the Auto-Summarize
  Titles switch, and used even when another provider answered the conversation
- **Long-press a conversation** in the history list to name it yourself or to ask
  for the summarized title right away; **a name you type is never revisited**

## Privacy: your data stays on your device

The product promise is verifiable, not just stated.

- **No account, no sign-up, no identity** — nothing to log in to
- Requests go to exactly two kinds of hosts: the provider endpoint you configured,
  and the MCP servers you added. Nothing else
- Conversations, presets and memory are stored **locally on the device**
- API keys and MCP credentials in the **Keychain**
- **No tracking, no analytics SDK, no third-party telemetry** — the app's privacy
  manifest declares no collected data types and no tracking domains
- Export and back up your data and take it with you, without asking anyone

---

## Everything else

| **Feature**              | **What it does** |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| **Reasoning and tools**  | `<thinking>` tags and `reasoning` / `thinking` fields parsed into their own collapsible block; tool calls expand to their arguments, latency, token delta and JSON result — both copyable |
| **Parameters**           | Temperature · Top P · Top K · Min P · Max Tokens · reasoning effort (low / medium / high) · penalties · seed · stop sequences · raw provider JSON — every knob your provider exposes, no config files |
| **Rendering**            | Markdown, KaTeX math, syntax-highlighted code and tables in one transcript surface that repaints only the streaming block — long answers stay smooth, with a typewriter reveal and lighter typography |
| **Attachments**          | Photos, PDFs and text files — a PDF is read into the prompt as text, and a photo opens at its original resolution |
| **Usage**                | Live `tok/s`, latency and up/down token counts under every reply |
| **Composer**             | Auto-grows with your text, expands into a full-screen editor and submits with the keyboard Send key; the row above it holds the context ring and the chat's preset, with parameters, reasoning, memory and prompt folded behind an arrow |
| **Prompt templates**     | Reusable system prompts, picked from the composer instead of retyped in every chat |
| **Work trace**           | A turn's thinking and tool calls fold into one line however many rounds it took, saying how long it thought and how many tools it called; open it for every call and its result |
| **Session statistics**   | The ring above the input opens the window's own account: how the context splits between system prompt, tools and messages, the cache hit share, the first-token wait and the reply speed |
| **Context window**       | Every model carries its own window as a number, with six presets one tap away; left alone it comes from the provider's model list, then models.dev, then 128K, and a value you typed is never overwritten |
| **Starter questions**    | A preset can carry the questions asked most often; they sit under an empty chat, and tapping one types it into the composer rather than sending it |
| **Chats by preset**      | A chat is filed under the preset its first message ran with, so editing the preset later does not move it, and the list can be filtered to one preset |
| **Error card**           | When a turn fails, one card with the reason and the one button that fixes it; a dropped connection fails at once, throttling and 5xx retry on their own |
| **Message actions**      | Edit and regenerate replies, long-press any message to edit / copy / delete, and pin one so it holds still while reasoning and tool cards expand |
| **Clear context**        | Start a fresh context inside the same conversation — earlier messages stay in the transcript, only what follows is sent to the model |
| **Navigation**           | Slide-out history drawer from the left edge, jump-to-bottom that appears only when it's needed |
| **Search and favorites** | Search conversations by title, subtitle or first message; star the ones you keep and they group at the top of the drawer |
| **Export**               | Batch export to Markdown, HTML or PDF (zip), or share a single conversation straight from its footer |
| **Backup and restore**   | A manual export is a plain JSON file, category by category, restored in-app — API keys and custom headers are never included |
| **Appearance**           | Light and dark, six transcript themes including sepia, a 12–21pt type slider and ten accent colours |
| **Localisation**         | **22 languages**, including Simplified and Traditional Chinese |
| **Onboarding**           | A setup guide that gets you from install to first answer, and a What's New card after each update |

## Requirements and limits

- **iOS / iPadOS 17 or later.** Background continuations and the Live Activity
  require **iOS 26**.
- **Remote MCP servers only.** iOS cannot spawn local processes, so `stdio`
  servers are not supported by any iOS client — including this one.
- The model does the thinking. BayesChat does not proxy, resell or route your
  requests through anyone.

## Support

- **Bugs and questions:** [open an issue](https://github.com/fan3cn/bayeschat/issues) — that's the main channel
- **Discord:** [discord.com/invite/6sQVmYzUaP](https://discord.com/invite/6sQVmYzUaP) — the fastest place for a quick question
- **X:** [@bayeschat](https://x.com/bayeschat) — release announcements
- **Email:** <support@bayeschat.xyz>, for anything you'd rather not post publicly
- **Privacy policy:** [bayeschat.xyz/privacy.html](https://bayeschat.xyz/privacy.html) is the canonical page ([why this repo only links to it](docs/privacy.md))
- **What changed in each release:** [CHANGELOG.md](CHANGELOG.md) — the technical record, commit by commit
- **What's new, in a release's own words:** [release-notes](release-notes/) — the App Store copy, English and Chinese
- **How it compares:** [BYOK AI chat clients for iOS compared](https://bayeschat.xyz/blog/posts/2026-09-18-best-byok-ai-chat-clients-ios.html)

When reporting a problem, please include the app version, your device model, the
iOS or iPadOS version, the provider and model you were using, and whether MCP was
involved. Those five details turn a "it doesn't work" into something fixable.
