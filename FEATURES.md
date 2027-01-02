<!-- generated from features.json by scripts/build-features-page.mjs; do not edit by hand -->
# BayesChat features

BayesChat is a native iOS BYOK (bring your own API key) AI chat app for iPhone and iPad with MCP support. This is the complete feature catalogue; the same data renders [bayeschat.xyz/features.html](https://bayeschat.xyz/features.html).

For the core capabilities in depth see [README.md](README.md); for release history see [WHATS_NEW.md](WHATS_NEW.md).

## Contents

- [BYOK & Providers](#byok-and-providers)
- [MCP & Built-in Tools](#mcp-and-built-in-tools)
- [Chat, Presets & Memory](#chat-presets-and-memory)
- [Input, Rendering & Appearance](#input-rendering-and-appearance)
- [Data, Import & Privacy](#data-import-and-privacy)
- [Plans & Pricing](#plans-and-pricing)
- [Requirements and limits](#requirements-and-limits)

---

## BYOK & Providers

<a id="byok"></a>
### BYOK — bring your own API key

Connect OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, local or any OpenAI-compatible model with your own API key; keys stay in Apple Keychain and pay the provider directly.

- Your own key, no token resale, no middleman
- OpenAI, Anthropic, Google Gemini, OpenRouter, DeepSeek, Mistral, Ollama, LM Studio and any OpenAI-compatible endpoint
- API keys and MCP tokens stored in Apple Keychain

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#byok)*

<a id="openai"></a>
### OpenAI — Chat Completions and Responses API

Use OpenAI models through both the Chat Completions and the Responses API.

- Chat Completions
- Responses API

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#openai)*

<a id="anthropic"></a>
### Anthropic — Messages API

Use Claude models through the Anthropic Messages API with your own Anthropic key.

- Anthropic Messages protocol

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#anthropic)*

<a id="gemini"></a>
### Google Gemini

Use Gemini models through Google's OpenAI-compatible endpoint with your own key.

- Google Gemini as a built-in provider

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#gemini)*

<a id="provider-catalog"></a>
### Provider catalogue with live updates

A public catalogue lists OpenRouter, DeepSeek, Mistral, xAI, Groq, Together AI, Fireworks AI and more; new providers reach the app without an update.

- Browse common providers without typing a base URL
- Catalogue updates without an App Store release
- Third parties can add a provider by pull request to the public repo

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#provider-catalog)*

<a id="local-models"></a>
### Local runtimes and OpenAI-compatible endpoints

Point BayesChat at Ollama, LM Studio, llama.cpp server or any OpenAI-compatible URL, including custom base URLs and protocol detection.

- Ollama with keep_alive handling
- LM Studio, llama.cpp server and other OpenAI-compatible runtimes
- Custom base URL; protocol detected from the URL you paste

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#local-models)*

<a id="custom-providers"></a>
### Custom providers and per-provider headers

Custom base URLs and per-provider headers with {session_id} and {model_id} placeholders make multi-protocol gateways work.

- Custom headers per provider
- {session_id} and {model_id} placeholders expanded per request
- Protocol detection for multi-protocol gateways

*Free · since 1.1.3 · [details](https://bayeschat.xyz/features.html#custom-providers)*

<a id="live-model-list"></a>
### Live model list

The model picker shows the models your key can actually call, not a fixed table.

- Fetches available models from the provider

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#live-model-list)*

<a id="model-catalog"></a>
### Model catalogue and reasoning capabilities

Model details and reasoning capabilities come from models.dev data and the bundled reasoning catalogue, with smart endpoint detection for unknown models.

- Model catalogue from models.dev
- Reasoning levels offered only when the model supports them
- Smart detection reads an unknown endpoint's chat template and keeps the result

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#model-catalog) · [see it in action](https://bayeschat.xyz/#params)*

<a id="add-provider-pr"></a>
### Add your provider to the public catalogue

Providers that speak OpenAI Chat Completions or Anthropic Messages can be added to the app's provider list by pull request, with no release.

- Requires BayesChat 1.1.7 or later
- Logo and metadata rules documented in PROVIDERS.md

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#add-provider-pr)*

<a id="reasoning-setup-panel"></a>
### Model reasoning setup panel

Configure per-model reasoning levels in a dedicated setup panel localized across 21 languages.

- Dedicated setup flow per model
- Localized across 21 languages

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#reasoning-setup-panel)*

## MCP & Built-in Tools

<a id="mcp"></a>
### MCP tools over Streamable HTTP

Connect remote MCP servers over Streamable HTTP, with bearer tokens or custom headers, per-tool toggles and per-chat enablement.

- Remote MCP servers only (iOS cannot spawn stdio processes)
- Bearer token or custom headers
- Validate & Fetch Tools discovers the server's tools
- Toggle tools individually; enabled per chat
- Concurrent calls, retry in place and head/tail truncation of large results

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#mcp) · [see it in action](https://bayeschat.xyz/#mcp)*

<a id="mcp-directory"></a>
### MCP server directory

The MCP screen recommends common servers, with a guided connect that shows where data travels and proves the server answers before saving.

- Recommended servers for search, page reading, maps and developer tools
- Guided connect with key link and connectivity check
- Empty tool picker opens the directory instead of a blank form

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#mcp-directory) · [see it in action](https://bayeschat.xyz/#mcp)*

<a id="built-in-tools"></a>
### Eighteen built-in tools

Eighteen tools across seven families need no extra API key or server: web search, page reading, weather, calendar, reminders, location, places, travel time, interactive charts, and ask-you.

- Web Search — Exa first, Bing and DuckDuckGo behind it
- Read Page / Fetch URL
- Weather — current conditions and a short forecast from Open-Meteo, no key
- Calendar and Reminders with write confirmation
- Location, Places and Travel Time
- Charts — render_chart produces interactive SVG charts with Chart/Table toggle
- Ask You — up to four questions mid-answer
- Sits in the same picker as MCP servers

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#built-in-tools) · [see it in action](https://bayeschat.xyz/#mcp)*

<a id="asks-before-writes"></a>
### Asks before it writes

Any tool that changes a calendar event or reminder stops on a confirmation card; nothing is written until you press Proceed.

- Confirmation card shows the old value struck through and the new value beside it
- Ask frequency is a setting under Settings · Tools
- Ambiguous requests stop on an ask-you form instead of guessing

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#asks-before-writes) · [see it in action](https://bayeschat.xyz/#asks)*

<a id="citations"></a>
### Cited answers — Mark Sources

Every sentence grounded in a web page carries a numbered citation, and the Sources row lists every page the answer read.

- Works for built-in tools and MCP servers that return pages
- Sources sheet lists each page with its icon, title and address
- An address the model wrote from memory is never marked

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#citations) · [see it in action](https://bayeschat.xyz/#sources)*

<a id="work-trace"></a>
### Work trace

A turn's thinking and tool calls fold into one clean line showing elapsed time and tool count, with active step shimmer, a progress spine, and smooth step expansion.

- Stays after the turn ends
- Active step shimmer and spine progress indicator while running
- Smoothly expands new steps with arguments, latency, token delta and result
- Auto-expand setting in Chat preferences

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#work-trace) · [see it in action](https://bayeschat.xyz/#trace)*

<a id="weather"></a>
### Weather tool and redesigned weather cards

A built-in weather tool reads current conditions and a short forecast from Open-Meteo with no key or account, rendered as a redesigned card with gradient SVG icons and temperature range bars.

- Current conditions, feels-like, humidity and wind
- Dimensional gradient SVG weather icons and daily range bars
- City-name geocoding via Open-Meteo before MapKit fallback
- No API key required

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#weather) · [see it in action](https://bayeschat.xyz/#mcp)*

<a id="map-cards"></a>
### Map link cards

A map link in a reply becomes a tappable card with the place, a map preview and a button that opens Amap, Apple Maps, Google Maps or Baidu Maps.

- Map preview when the link carries coordinates
- Opens the installed map app, with web fallback

*Pro · since 2.0.1 · [details](https://bayeschat.xyz/features.html#map-cards) · [see it in action](https://bayeschat.xyz/#mcp)*

## Chat, Presets & Memory

<a id="chat-presets"></a>
### Chat Presets

Save model, prompt, parameters, tools and memory as one reusable Chat Preset, with starter questions, and switch with one tap.

- One tap switches model, prompt, parameters, tools and memory
- Starter questions appear under an empty chat; tapping fills them in without sending
- Chats are filed under the preset they started with and filterable by preset
- Editing a preset leaves old chats where they were

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#chat-presets) · [see it in action](https://bayeschat.xyz/#presets)*

<a id="prompt-templates"></a>
### Prompt Templates and variables

Reusable system prompts live in a template library; prompts resolve variables such as {{model_id}} at send time.

- Prompt template picker in the composer
- Per-chat system prompt switch on every plan
- Variables resolved when sending

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#prompt-templates) · [see it in action](https://bayeschat.xyz/#params)*

<a id="memory"></a>
### Two-tier Memory — on-device long-term memory

Two-tier long-term memory learns durable facts and preferences on your device, retrieves them with hybrid matching and free-form convergent tags, and runs decoupled from title naming.

- Two-tier architecture with hybrid retrieval and free-form tags
- Decoupled from manual and automatic title naming
- Review, edit or delete any memory; switch on/off per chat
- Stored locally in SwiftData with a reveal capsule

*Pro · since 1.1.4 · [details](https://bayeschat.xyz/features.html#memory) · [see it in action](https://bayeschat.xyz/#memory)*

<a id="compact"></a>
### Compact — context compaction and prompt caching

Fold all completed turns into a concise summary with stepped tool clearing and stabilized prompt caching, so long chats keep going reliably.

- Folds all completed turns cleanly instead of retaining the last turn
- Stepped tool clearing and stabilized prompt cache hits
- Every original turn stays visible in the transcript
- Pro, runs manually or automatically at your threshold

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#compact) · [see it in action](https://bayeschat.xyz/#trace)*

<a id="context-window"></a>
### Context window per model

Each model carries its own context window as a number, with six presets and automatic lookup from the provider, models.dev or 128K.

- Accepts 131072, 128K and 1M formats
- Six one-tap presets: 8K, 32K, 128K, 200K, 262,144, 1M
- A value you typed is never overwritten by a refresh

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#context-window) · [see it in action](https://bayeschat.xyz/#params)*

<a id="session-statistics"></a>
### Session Statistics

Redesigned usage overview with a context treemap, token trend chart, step waterfall, and clearer prompt cache hit tracking across providers.

- Context treemap split across system prompt, tools and messages
- Token trend chart and step waterfall view
- Hardened cache hit/write accounting across API wires

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#session-statistics) · [see it in action](https://bayeschat.xyz/#trace)*

<a id="reply-statistics"></a>
### Reply footer and Reply Statistics

Each reply footer opens a redesigned Reply Statistics panel with hero KPI tiles, step waterfall breakdown, and overall cache hit emphasis.

- Aligned hero KPI tiles and step waterfall
- Highlights overall cache hit share alongside latest step
- Copy, share, retry and delete actions right in the footer

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#reply-statistics) · [see it in action](https://bayeschat.xyz/#trace)*

<a id="smart-titles"></a>
### Smart titles

Auto-generated titles summarize the whole conversation instead of drifting toward the latest turn, run decoupled from memory, and keep book-title marks.

- Summarizes opening and closing turns within a token budget
- Manual title summarization never modifies long-term memory
- Preserves book-title marks and never overwrites a name you type

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#smart-titles)*

<a id="reasoning"></a>
### Reasoning levels and reasoning panel

The reasoning panel offers only the levels the model really takes and shows the exact request about to be sent.

- Thinking tags and reasoning fields fold into their own block
- Levels come from the model's real capabilities, with smart detection
- Shows the final request before sending

*Free & Pro · since 1.1.7 · [details](https://bayeschat.xyz/features.html#reasoning) · [see it in action](https://bayeschat.xyz/#params)*

<a id="parameters"></a>
### Parameters and fine control

Temperature, Top P, Top K, Min P, Max Tokens, penalties, seed, stop sequences and raw JSON are available per chat; basic parameters are free, advanced ones are Pro.

- Basic parameters on Free
- Advanced parameters, reasoning effort and raw provider JSON on Pro
- Per-model defaults and session parameters

*Free & Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#parameters) · [see it in action](https://bayeschat.xyz/#params)*

<a id="error-card"></a>
### Error card and automatic retries

When a turn fails, one card gives the reason and one fix action; dropped connections fail fast, while throttling and 5xx retry on their own.

- Retry, unlock or switch model from the card
- Long-press the newest prompt to retry manually

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#error-card)*

<a id="message-actions"></a>
### Message actions

Edit, regenerate, copy, delete and pin messages; long-press any message for its menu.

- Pin a message so it holds still while cards expand
- Delete asks for confirmation in a system alert

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#message-actions)*

<a id="clear-context"></a>
### Clear context

Start a fresh context inside the same conversation, keeping earlier messages in the transcript without sending them to the model.

- Earlier messages stay visible
- Only what follows is sent to the model

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#clear-context)*

<a id="message-time"></a>
### Time-aware messages and dated conversations

Every message carries its local time so questions about today use the clock, and chats that cross midnight are split by day.

- Local time frozen onto each user turn
- Today, Yesterday and older dates in the history list

*Free · since 1.1.8 · [details](https://bayeschat.xyz/features.html#message-time)*

<a id="history-search"></a>
### Search, favourites and history list

Search conversations by title, subtitle or first message; star favourites; filter by Chat Preset or imported source.

- Favourites group at the top of the drawer
- Filter the list by preset or import source

*Free · since 1.1.9 · [details](https://bayeschat.xyz/features.html#history-search)*

<a id="composer"></a>
### Composer

The input grows with your text, opens into a full-screen editor, supports hardware keyboard shortcuts, and keeps the context ring and preset visible.

- Hardware keyboard: Shift+Return / Option+Return for newline, Command+Return to send
- Parameters, reasoning, memory and prompt fold behind one arrow
- Context ring and current Chat Preset stay visible

*Free · since 1.1.1 · [details](https://bayeschat.xyz/features.html#composer)*

<a id="chat-preferences"></a>
### Chat preferences and notifications

Auto-expand work trace, Mark Sources, auto-summarize titles, haptic feedback and a notification when a response finishes while you are away.

- Title model picker
- Completion notification opens the finished conversation

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#chat-preferences)*

<a id="share-extension"></a>
### iOS Share Extension

Share text, links, and content from other apps directly into the BayesChat composer.

- Works from the system share sheet
- Hands content straight to the composer

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#share-extension)*

<a id="showcase-conversations"></a>
### Interactive showcase conversations

Explore sample conversations localized across all 22 languages with smooth paging before connecting your own API key.

- Localized in all 22 shipped languages
- Includes interactive cards and memory previews

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#showcase-conversations)*

## Input, Rendering & Appearance

<a id="attachments"></a>
### Attachments — photos, PDFs and text files

Send photos, PDFs and text files in the prompt; PDFs are read as text, photos open at original resolution and pasted images work.

- Photos, PDFs and text files
- Tapping a photo opens the original image
- Document previews can be saved to Files via the share sheet
- Pasted images and recent-photo shortcut

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#attachments)*

<a id="rendering"></a>
### Rich rendering and 120Hz streaming

Markdown, KaTeX math, syntax-highlighted code, tables, and inline cards stream with silky 120Hz native spring auto-follow scrolling.

- Markdown, LaTeX, code highlighting, tables and inline cards
- Silky 120Hz native spring auto-follow streaming with zero reflow jumps
- Touch-revealed copy buttons on blockquotes and tables

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#rendering)*

<a id="typography"></a>
### Typography settings

A 12–21pt type slider, regular-weight replies, softer ink and one spacing rhythm across headings, paragraphs, lists and code.

- Type size slider 12–21pt
- Body weight and line height scale with text size
- Shared spacing between blocks

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#typography) · [see it in action](https://bayeschat.xyz/#appearance)*

<a id="themes"></a>
### Themes and accent colours

Light and dark appearance, seven transcript themes including Sepia, Solarized, Nord, Gruvbox, Rosé Pine and Everforest, with bundled accents and matching code blocks.

- Light and dark appearance
- Seven transcript themes including new Everforest preset
- Bundled theme accents, bubble colors and theme-aware code blocks

*Free · since 1.0.8 · [details](https://bayeschat.xyz/features.html#themes) · [see it in action](https://bayeschat.xyz/#appearance)*

<a id="background-tasks"></a>
### Background tasks and Live Activity

On iOS 26 long answers and tool runs keep going after you leave the app, with progress on the Lock Screen and in the Dynamic Island.

- Progress card keeps counting through tool calls
- Interrupted turns are saved before suspension
- Completion notification when the run finishes

*Free · since 1.1.5 · [details](https://bayeschat.xyz/features.html#background-tasks) · [see it in action](https://bayeschat.xyz/#tasks)*

<a id="ipad-duo"></a>
### iPad and iPhone Duo layouts

On iPad the conversation list stays beside the chat in both orientations; iPhone Duo cover and unfolded layouts keep the same conversation loaded; hardware keyboard and menu bar shortcuts work.

- iPad split layout and centred settings sheet
- iPhone Duo cover and column layouts
- Keyboard shortcuts for New Chat, history and Settings

*Free · since 1.1.9 · [details](https://bayeschat.xyz/features.html#ipad-duo)*

<a id="localisation"></a>
### 22 languages

The app is localised into 22 languages, including Simplified and Traditional Chinese.

- 22 languages in Localizable.xcstrings
- Language picker in Settings

*Free · since 1.1.4 · [details](https://bayeschat.xyz/features.html#localisation)*

<a id="onboarding-whatsnew"></a>
### Unified setup guide, showcase and What's New

A swipeable 6-page onboarding flow with interactive 22-language showcase chats, split Guides/Contact/About sections, and illustrated What's New cards.

- 6-page swipeable setup guide with showcase examples
- What's New sheet with 8 themed SwiftUI artwork cards in 2.1.0

*Free · since 1.1.2 · [details](https://bayeschat.xyz/features.html#onboarding-whatsnew)*

<a id="haptics"></a>
### Haptic feedback

Subtle Taptic cues for send, reply start, finish, drawer toggle, and unified soft feedback when copying code, quotes, tables, or cards.

- Unified soft tap for all copy buttons
- Switch under Chat preferences

*Free · since 1.1.7 · [details](https://bayeschat.xyz/features.html#haptics)*

<a id="bayes-theorem"></a>
### Bayes' Theorem page

About sets the formula as a fraction and tells the story behind the app's name.

- Formula and story in About

*Free · since 1.1.8 · [details](https://bayeschat.xyz/features.html#bayes-theorem)*

<a id="inline-chart-cards"></a>
### Interactive SVG chart cards

The built-in render_chart tool turns validated data into interactive SVG charts right inside replies, with a built-in Chart/Table toggle.

- Bar, stacked bar, horizontal bar, line, area, pie, donut, and scatter charts
- Single-series charts follow the active theme accent

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#inline-chart-cards)*

<a id="rich-action-cards"></a>
### Place, route, calendar, and reminder cards

Built-in tool results draw as clean, theme-blended cards for places, travel routes, calendar events, and reminders with quick actions.

- Surface-blended card styling across every theme
- Map previews snapshot into exports

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#rich-action-cards)*

<a id="blockquote-copy-button"></a>
### Touch-revealed quote and table copy buttons

Blockquotes and tables keep their copy buttons hidden at rest, reveal them on touch with opaque checkmarks, and trigger unified soft haptic feedback.

- Copies plain quote text without Markdown markers
- Unified soft haptic feedback across code, quotes, tables, and cards

*Free · since 2.1.0 · [details](https://bayeschat.xyz/features.html#blockquote-copy-button)*

## Data, Import & Privacy

<a id="import-chats"></a>
### Import chats from other apps

Bring conversations in from Claude, ChatGPT, Grok, DeepSeek, Chatbox, Kelivo, Open WebUI, LobeChat, NextChat, TypingMind or a Custom JSON file, processed on device only.

- Keeps text, reasoning, model notes, timestamps, pictures and documents where the export contains them
- Supported apps listed under Settings -> Data -> Import Chat History
- Documented Custom JSON format for other sources

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#import-chats)*

<a id="export-share"></a>
### Export and share conversations

Share selected turns or a whole conversation as a long image, Markdown, HTML or PDF.

- Turn picker chooses exactly which replies to share
- Long image laid out at phone width and rendered at 3x
- HTML is one offline file with inlined fonts; PDF is paginated A4 with page numbers

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#export-share)*

<a id="backup-restore"></a>
### Backup and restore

Export a versioned JSON backup category by category and restore it in app; encrypted backups use AES-256-GCM with a password or iCloud Keychain key.

- API keys and custom headers are never included
- Select categories to back up
- Restore merges by id or name without deleting anything
- AES-256-GCM encryption

*Free & Pro · since 1.0.8 · [details](https://bayeschat.xyz/features.html#backup-restore)*

<a id="icloud-key-sync"></a>
### iCloud Key Sync

Provider keys and MCP tokens sync through iCloud Keychain to other devices on the same Apple ID, off until you turn it on.

- Off by default
- Turning it off removes the iCloud copy and keeps keys on this iPhone

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#icloud-key-sync)*

<a id="icloud-backup"></a>
### Automatic iCloud Drive backup and restore

Pro writes one encrypted backup per device into your own iCloud Drive automatically and can restore merged or replacing everything.

- One encrypted file per device in your own iCloud Drive
- Verifies every item and checksum before trusting a backup
- Restore merged or replace everything; the restore screen shows when the backup was taken, on which device and what it holds
- Restoring is not gated: a backup from a trial or a lapsed plan is still restorable

*Pro · since 2.0.0 · [details](https://bayeschat.xyz/features.html#icloud-backup)*

<a id="privacy"></a>
### Privacy by design

No account, no cloud, no analytics SDK; chats and memories live in local SwiftData and keys in Apple Keychain. Requests go only to the provider and MCP servers you configure; the built-in web search and weather tools additionally contact their own services (Exa, Bing or DuckDuckGo; Open-Meteo) when you invoke them.

- No account, sign-up or identity
- Requests go only to configured provider endpoints and MCP servers — built-in tools use their own services when you invoke them (web search: Exa, Bing or DuckDuckGo; weather: Open-Meteo)
- Privacy manifest declares no collected data and no tracking domains
- Export and back up your data without asking anyone

*Free · since 1.0.0 · [details](https://bayeschat.xyz/features.html#privacy)*

<a id="temp-cleanup"></a>
### Temporary file cleanup

Temporary copies left by interrupted backups, imports and unfinished shares are removed at launch and when each job ends.

- Storage does not creep up
- Includes unencrypted halves of interrupted encrypted backups

*Free · since 2.0.1 · [details](https://bayeschat.xyz/features.html#temp-cleanup)*

<a id="bulk-export"></a>
### Bulk export history

Export many conversations at once as a shareable archive, including one long PNG per conversation bundled in a zip; single-conversation export is available on the Free plan.

- Batch archive on Pro
- Multiple conversations export as one zip of long PNGs
- Single-chat export on Free

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#bulk-export)*

## Plans & Pricing

<a id="free-plan"></a>
### Free plan

Free to download: BYOK, on-device storage, streaming Markdown/LaTeX, themes, basic parameters and your own system prompt; 30 starter messages then 50 per month and up to 10 per day, 1 provider.

- BYOK with one provider
- 30 starter messages, then 50 per month and up to 10 per day
- On-device chats and Keychain
- Streaming Markdown/LaTeX, themes and basic parameters
- Restore a backup and export a single chat

*Free · since 2.0.0 · [details](https://bayeschat.xyz/features.html#free-plan)*

<a id="pro-plan"></a>
### Pro — one-time $14.99 purchase

A single $14.99 in-app purchase unlocks unlimited messages and providers, Chat Presets, prompt templates, built-in tools, MCP, Memory, Compact, Key Sync, iCloud backup, advanced parameters and bulk export.

- One-time purchase, no subscription
- Lifetime access
- Unlimited messages and providers

*Pro · since 1.0.0 · [details](https://bayeschat.xyz/features.html#pro-plan)*

<a id="pro-trial"></a>
### 3-day Pro trial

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
