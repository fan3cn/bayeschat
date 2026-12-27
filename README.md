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
  <img src="docs/badges/version.svg" alt="Version 2.0.1, build 136">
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
  <a href="release-notes/"><code>Release Notes</code></a> &nbsp;
  <a href="PROVIDERS.md"><code>Providers</code></a> &nbsp;
  <a href="#support"><code>Support</code></a> &nbsp;
  <a href="README.zh-CN.md"><code>简体中文</code></a>
</p>

**The official BayesChat repo** — news, docs and release notes for every release.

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

<!-- FEATURES:START — generated from features.json by scripts/build-readme-features.mjs; do not edit by hand -->
## Features

Every capability below is generated from [`features.json`](features.json) — the same source renders the website's [feature page](https://bayeschat.xyz/features.html) and the in-app list. Edit the JSON, run `node scripts/build-readme-features.mjs`, and do not hand-edit this block.

### BYOK & Providers

#### BYOK — bring your own API key

Connect OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, local or any OpenAI-compatible model with your own API key; keys stay in Apple Keychain and pay the provider directly.

- Your own key, no token resale, no middleman
- OpenAI, Anthropic, Google Gemini, OpenRouter, DeepSeek, Mistral, Ollama, LM Studio and any OpenAI-compatible endpoint
- API keys and MCP tokens stored in Apple Keychain

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#byok)*

#### OpenAI — Chat Completions and Responses API

Use OpenAI models through both the Chat Completions and the Responses API.

- Chat Completions
- Responses API

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#openai)*

#### Anthropic — Messages API

Use Claude models through the Anthropic Messages API with your own Anthropic key.

- Anthropic Messages protocol

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#anthropic)*

#### Google Gemini

Use Gemini models through Google's OpenAI-compatible endpoint with your own key.

- Google Gemini as a built-in provider

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#gemini)*

#### Provider catalogue with live updates

A public catalogue lists OpenRouter, DeepSeek, Mistral, xAI, Groq, Together AI, Fireworks AI and more; new providers reach the app without an update.

- Browse common providers without typing a base URL
- Catalogue updates without an App Store release
- Third parties can add a provider by pull request to the public repo

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#provider-catalog)*

#### Local runtimes and OpenAI-compatible endpoints

Point BayesChat at Ollama, LM Studio, llama.cpp server or any OpenAI-compatible URL, including custom base URLs and protocol detection.

- Ollama with keep_alive handling
- LM Studio, llama.cpp server and other OpenAI-compatible runtimes
- Custom base URL; protocol detected from the URL you paste

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#local-models)*

#### Custom providers and per-provider headers

Custom base URLs and per-provider headers with {session_id} and {model_id} placeholders make multi-protocol gateways work.

- Custom headers per provider
- {session_id} and {model_id} placeholders expanded per request
- Protocol detection for multi-protocol gateways

*Free · since 1.1.3 · [details](https://bayeschat.xyz/features.html#custom-providers)*

#### Live model list

The model picker shows the models your key can actually call, not a fixed table.

- Fetches available models from the provider

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#live-model-list)*

#### Model catalogue and reasoning capabilities

Model details and reasoning capabilities come from models.dev data and the bundled reasoning catalogue, with smart endpoint detection for unknown models.

- Model catalogue from models.dev
- Reasoning levels offered only when the model supports them
- Smart detection reads an unknown endpoint's chat template and keeps the result

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#model-catalog)*

#### Add your provider to the public catalogue

Providers that speak OpenAI Chat Completions or Anthropic Messages can be added to the app's provider list by pull request, with no release.

- Requires BayesChat 1.1.7 or later
- Logo and metadata rules documented in PROVIDERS.md

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#add-provider-pr)*

### MCP & Built-in Tools

#### MCP tools over Streamable HTTP

Connect remote MCP servers over Streamable HTTP, with bearer tokens or custom headers, per-tool toggles and per-chat enablement.

- Remote MCP servers only (iOS cannot spawn stdio processes)
- Bearer token or custom headers
- Validate & Fetch Tools discovers the server's tools
- Toggle tools individually; enabled per chat
- Concurrent calls, retry in place and head/tail truncation of large results

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#mcp)*

#### MCP server directory

The MCP screen recommends common servers, with a guided connect that shows where data travels and proves the server answers before saving.

- Recommended servers for search, page reading, maps and developer tools
- Guided connect with key link and connectivity check
- Empty tool picker opens the directory instead of a blank form

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#mcp-directory)*

#### Sixteen built-in tools

Sixteen tools in six families need no extra API key and no server: web search, page reading, calendar, reminders, location, places, travel time and ask-you.

- Web Search — Exa first, Bing and DuckDuckGo behind it
- Read Page / Fetch URL
- Calendar and Reminders with write confirmation
- Location, Places and Travel Time
- Ask You — up to four questions mid-answer
- Sits in the same picker as MCP servers

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#built-in-tools)*

#### Asks before it writes

Any tool that changes a calendar event or reminder stops on a confirmation card; nothing is written until you press Proceed.

- Confirmation card shows the old value struck through and the new value beside it
- Ask frequency is a setting under Settings · Tools
- Ambiguous requests stop on an ask-you form instead of guessing

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#asks-before-writes)*

#### Cited answers — Mark Sources

Every sentence grounded in a web page carries a numbered citation, and the Sources row lists every page the answer read.

- Works for built-in tools and MCP servers that return pages
- Sources sheet lists each page with its icon, title and address
- An address the model wrote from memory is never marked

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#citations)*

#### Work trace

A turn's thinking and tool calls fold into one line saying how long it thought and how many tools it called; open it for every call and its result.

- Stays after the turn ends
- Shows arguments, latency, token delta and result per call
- Auto-expand setting in Chat preferences

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#work-trace)*

#### Weather tool and weather cards

A built-in weather tool reads current conditions and a short forecast from Open-Meteo with no key or account; replies can show a weather card with hourly details.

- Current conditions, feels-like, humidity and wind
- Daily forecast and hourly strip
- No API key required

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#weather)*

#### Map link cards

A map link in a reply becomes a tappable card with the place, a map preview and a button that opens Amap, Apple Maps, Google Maps or Baidu Maps.

- Map preview when the link carries coordinates
- Opens the installed map app, with web fallback

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#map-cards)*

### Chat, Presets & Memory

#### Chat Presets

Save model, prompt, parameters, tools and memory as one reusable Chat Preset, with starter questions, and switch with one tap.

- One tap switches model, prompt, parameters, tools and memory
- Starter questions appear under an empty chat; tapping fills them in without sending
- Chats are filed under the preset they started with and filterable by preset
- Editing a preset leaves old chats where they were

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#chat-presets)*

#### Prompt Templates and variables

Reusable system prompts live in a template library; prompts resolve variables such as {{model_id}} at send time.

- Prompt template picker in the composer
- Per-chat system prompt switch
- Variables resolved when sending

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#prompt-templates)*

#### Memory — on-device long-term memory

The assistant learns durable facts and preferences from your chats, stores them on your device and applies them in later conversations.

- Review, edit or delete any memory
- Switch memory on or off per chat
- Memories are kept in SwiftData; each note holds up to 1,000 characters
- A capsule shows what was just learned

*Pro · since 1.1.4 · [details](https://bayeschat.xyz/features.html#memory)*

#### Compact — context compaction

Fold a long conversation's earliest turns into one summary, marked where it happened, so the chat keeps going instead of failing.

- Marks the fold and what it was worth (for example 123K into 22K)
- Summary is sent as its own block ahead of the prompt
- Every original turn stays in the transcript
- Pro, runs only when asked

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#compact)*

#### Context window per model

Each model carries its own context window as a number, with six presets and automatic lookup from the provider, models.dev or 128K.

- Accepts 131072, 128K and 1M formats
- Six one-tap presets: 8K, 32K, 128K, 200K, 262,144, 1M
- A value you typed is never overwritten by a refresh

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#context-window)*

#### Session Statistics

The ring above the input opens the conversation's account: context split, cache hit share, first-token wait and reply speed.

- Context split between system prompt, tool definitions and messages
- Cache hit share and token totals
- Timing: LLM time, tool time, total time, TTFT and tokens per second

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#session-statistics)*

#### Reply footer and Reply Statistics

Each reply's footer carries Reply Statistics, copy, share and a more menu with retry and delete; figures open in their own panel.

- Reply Statistics panel from the pie-chart button
- Delete confirms in a system alert

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#reply-statistics)*

#### Smart titles

Conversations are named once they fall quiet, from the whole topic, on a model of your choosing; long-press to name one yourself.

- Uses first message, a summary and the last few messages within a budget
- Title model can be pinned independently of the chat's model
- A name you type is never overwritten

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#smart-titles)*

#### Reasoning levels and reasoning panel

The reasoning panel offers only the levels the model really takes and shows the exact request about to be sent.

- Thinking tags and reasoning fields fold into their own block
- Levels come from the model's real capabilities, with smart detection
- Shows the final request before sending

*Free & Pro · since 1.1.7 · [details](https://bayeschat.xyz/features.html#reasoning)*

#### Parameters and fine control

Temperature, Top P, Top K, Min P, Max Tokens, penalties, seed, stop sequences and raw JSON are available per chat; basic parameters are free, advanced ones are Pro.

- Basic parameters on Free
- Advanced parameters, reasoning effort and raw provider JSON on Pro
- Per-model defaults and session parameters

*Free & Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#parameters)*

#### Error card and automatic retries

When a turn fails, one card gives the reason and one fix action; dropped connections fail fast, while throttling and 5xx retry on their own.

- Retry, unlock or switch model from the card
- Long-press the newest prompt to retry manually

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#error-card)*

#### Message actions

Edit, regenerate, copy, delete and pin messages; long-press any message for its menu.

- Pin a message so it holds still while cards expand
- Delete asks for confirmation in a system alert

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#message-actions)*

#### Clear context

Start a fresh context inside the same conversation, keeping earlier messages in the transcript without sending them to the model.

- Earlier messages stay visible
- Only what follows is sent to the model

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#clear-context)*

#### Time-aware messages and dated conversations

Every message carries its local time so questions about today use the clock, and chats that cross midnight are split by day.

- Local time frozen onto each user turn
- Today, Yesterday and older dates in the history list

*Free · since 1.1.8 · [details](https://bayeschat.xyz/features.html#message-time)*

#### Search, favourites and history list

Search conversations by title, subtitle or first message; star favourites; filter by Chat Preset or imported source.

- Favourites group at the top of the drawer
- Filter the list by preset or import source

*Free · since 1.1.9 · [details](https://bayeschat.xyz/features.html#history-search)*

#### Composer

The input grows with your text, opens into a full-screen editor and submits with the keyboard Send key; the row above holds the context ring and preset.

- Parameters, reasoning, memory and prompt fold behind one arrow
- Context ring and current Chat Preset stay visible
- Send button is a 36-point disc with clear empty and ready states

*Free · since 1.1.1 · [details](https://bayeschat.xyz/features.html#composer)*

#### Chat preferences and notifications

Auto-expand work trace, Mark Sources, auto-summarize titles, haptic feedback and a notification when a response finishes while you are away.

- Title model picker
- Completion notification opens the finished conversation

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#chat-preferences)*

### Input, Rendering & Appearance

#### Attachments — photos, PDFs and text files

Send photos, PDFs and text files in the prompt; PDFs are read as text, photos open at original resolution and pasted images work.

- Photos, PDFs and text files
- Tapping a photo opens the original image
- Document previews can be saved to Files via the share sheet
- Pasted images and recent-photo shortcut

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#attachments)*

#### Rich rendering and streaming

Markdown, KaTeX math, syntax-highlighted code and tables render in one transcript that streams smoothly without re-laying out the whole answer.

- Markdown, LaTeX, code highlighting and tables
- Coalesced streaming with typewriter reveal
- Long answers stay smooth

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#rendering)*

#### Typography settings

A 12–21pt type slider, regular-weight replies, softer ink and one spacing rhythm across headings, paragraphs, lists and code.

- Type size slider 12–21pt
- Body weight and line height scale with text size
- Shared spacing between blocks

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#typography)*

#### Themes and accent colours

Light and dark appearance, six transcript themes including Sepia, Solarized, Nord and Gruvbox, and ten accent colours.

- Light and dark appearance
- Six transcript themes
- Ten accent colours and chat theme

*Free · since 1.0.8 · [details](https://bayeschat.xyz/features.html#themes)*

#### Background tasks and Live Activity

On iOS 26 long answers and tool runs keep going after you leave the app, with progress on the Lock Screen and in the Dynamic Island.

- Progress card keeps counting through tool calls
- Interrupted turns are saved before suspension
- Completion notification when the run finishes

*Free · since 1.1.5 · [details](https://bayeschat.xyz/features.html#background-tasks)*

#### iPad and iPhone Duo layouts

On iPad the conversation list stays beside the chat in both orientations; iPhone Duo cover and unfolded layouts keep the same conversation loaded; hardware keyboard and menu bar shortcuts work.

- iPad split layout and centred settings sheet
- iPhone Duo cover and column layouts
- Keyboard shortcuts for New Chat, history and Settings

*Free · since 1.1.9 · [details](https://bayeschat.xyz/features.html#ipad-duo)*

#### 22 languages

The app is localised into 22 languages, including Simplified and Traditional Chinese.

- 22 languages in Localizable.xcstrings
- Language picker in Settings

*Free · since 1.1.4 · [details](https://bayeschat.xyz/features.html#localisation)*

#### Onboarding and in-app What's New

A setup guide takes you from install to first answer, and a What's New card appears once after each update.

- Setup guide with a first-message card
- What's New card keyed to the marketing version

*Free · since 1.1.2 · [details](https://bayeschat.xyz/features.html#onboarding-whatsnew)*

#### Haptic feedback

A tap when you send, a softer one when the answer starts, and one when it finishes; the history panel gives a soft tap as it opens and closes.

- Switch under Chat preferences

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#haptics)*

#### Bayes' Theorem page

About sets the formula as a fraction and tells the story behind the app's name.

- Formula and story in About

*Free · since 1.1.8 · [details](https://bayeschat.xyz/features.html#bayes-theorem)*

### Data, Import & Privacy

#### Import chats from other apps

Bring conversations in from Claude, ChatGPT, Grok, DeepSeek, Chatbox, Kelivo, Open WebUI, LobeChat, NextChat, TypingMind or a Custom JSON file, processed on device only.

- Keeps text, reasoning, model notes, timestamps, pictures and documents where the export contains them
- Supported apps listed under Settings -> Data -> Import Chat History
- Documented Custom JSON format for other sources

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#import-chats)*

#### Export and share conversations

Share selected turns or a whole conversation as a long image, Markdown, HTML or PDF.

- Turn picker chooses exactly which replies to share
- Long image laid out at phone width and rendered at 3x
- HTML is one offline file with inlined fonts; PDF is paginated A4 with page numbers

*Free & Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#export-share)*

#### Backup and restore

Export a versioned JSON backup category by category and restore it in app; encrypted backups use AES-256-GCM with a password or iCloud Keychain key.

- API keys and custom headers are never included
- Select categories to back up
- Restore merges by id or name without deleting anything
- AES-256-GCM encryption

*Free & Pro · since 1.0.8 · [details](https://bayeschat.xyz/features.html#backup-restore)*

#### iCloud Key Sync

Provider keys and MCP tokens sync through iCloud Keychain to other devices on the same Apple ID, off until you turn it on.

- Off by default
- Turning it off removes the iCloud copy and keeps keys on this iPhone

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#icloud-key-sync)*

#### Automatic iCloud Drive backup

Pro writes one encrypted backup per device into your own iCloud Drive automatically and can restore merged or replacing everything.

- One encrypted file per device in your own iCloud Drive
- Verifies every item and checksum before trusting a backup
- Restore merged or replace everything

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#icloud-backup)*

#### Privacy by design

No account, no cloud, no analytics SDK; chats and memories live in local SwiftData, keys in Apple Keychain, and requests go only to your provider and MCP servers.

- No account, sign-up or identity
- Requests go only to configured provider endpoints and MCP servers
- Privacy manifest declares no collected data and no tracking domains
- Export and back up your data without asking anyone

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#privacy)*

#### Temporary file cleanup

Temporary copies left by interrupted backups, imports and unfinished shares are removed at launch and when each job ends.

- Storage does not creep up
- Includes unencrypted halves of interrupted encrypted backups

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#temp-cleanup)*

#### Bulk export history

Export many conversations at once as a shareable archive, including one long PNG per conversation bundled in a zip; single-conversation export is available on the Free plan.

- Batch archive on Pro
- Multiple conversations export as one zip of long PNGs
- Single-chat export on Free

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#bulk-export)*

### Plans & Pricing

#### Free plan

Free to download: BYOK, on-device storage, streaming Markdown/LaTeX, themes, basic parameters and prompt templates; 30 starter messages then 50 per month, 1 provider.

- BYOK with one provider
- 30 starter messages, then 50 per month
- On-device chats and Keychain
- Streaming Markdown/LaTeX, themes and basic parameters
- Restore a backup and export a single chat

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#free-plan)*

#### Pro — one-time $14.99 purchase

A single $14.99 in-app purchase unlocks unlimited messages and providers, Chat Presets, built-in tools, MCP, Memory, Compact, Key Sync, iCloud backup, advanced parameters and bulk export.

- One-time purchase, no subscription
- Lifetime access
- Unlimited messages and providers

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#pro-plan)*

#### 3-day Pro trial

Three days of Pro, taken only when you ask for it: every Pro feature is on for 72 hours, once per Apple Account.

- Clock starts at the tap
- One trial per Apple Account

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#pro-trial)*

## Requirements and limits

- iOS and iPadOS 17 or later.
- Background continuations and the Live Activity require iOS 26.
- Remote MCP servers only — iOS cannot spawn local processes, so stdio servers are not supported.
- Mac is coming soon; no Android or Windows version yet.
- BayesChat does not proxy, resell or route requests through its own servers.
<!-- FEATURES:END -->

## Support

- **Bugs and questions:** [open an issue](https://github.com/fan3cn/bayeschat/issues) — that's the main channel
- **Discord:** [discord.com/invite/6sQVmYzUaP](https://discord.com/invite/6sQVmYzUaP) — the fastest place for a quick question
- **X:** [@bayeschat](https://x.com/bayeschat) — release announcements
- **Email:** <support@bayeschat.xyz>, for anything you'd rather not post publicly
- **Privacy policy:** [bayeschat.xyz/privacy.html](https://bayeschat.xyz/privacy.html) is the canonical page ([why this repo only links to it](docs/privacy.md))
- **What's new, in a release's own words:** [release-notes](release-notes/) (App Store copy, English and Chinese) — also at [bayeschat.xyz/whats-new.html](https://bayeschat.xyz/whats-new.html)
- **How it compares:** [BYOK AI chat clients for iOS compared](https://bayeschat.xyz/blog/posts/2026-09-18-best-byok-ai-chat-clients-ios.html)

When reporting a problem, please include the app version, your device model, the
iOS or iPadOS version, the provider and model you were using, and whether MCP was
involved. Those five details turn a "it doesn't work" into something fixable.
