<!-- generated from release-notes/*.txt by scripts/build-whatsnew-page.mjs; do not edit by hand -->
# What's new in BayesChat

Release notes for every BayesChat version, newest first — new features, improvements and important fixes, written for users. The website renders the same notes at [bayeschat.xyz/whats-new.html](https://bayeschat.xyz/whats-new.html). For the full capability list see [FEATURES.md](FEATURES.md); the raw App Store copy stays in [release-notes/](release-notes/).

## Versions

- [2.1.0](#210) — January 2, 2027
- [2.0.2](#202) — December 27, 2026
- [2.0.1](#201) — December 25, 2026
- [2.0.0](#200) — December 12, 2026
- [1.1.9](#119) — November 22, 2026
- [1.1.8](#118) — November 2, 2026
- [1.1.7](#117) — October 29, 2026
- [1.1.6](#116) — October 22, 2026
- [1.1.5](#115) — October 20, 2026
- [1.1.4](#114) — October 19, 2026
- [1.1.3](#113) — October 14, 2026
- [1.1.2](#112) — September 2026
- [1.1.1](#111) — September 2026
- [1.0.9](#109) — August 27, 2026
- [1.0.8](#108) — August 17, 2026
- [1.0.7](#107)
- [1.0.6](#106)


---

<a id="210"></a>
## 2.1.0 — January 2, 2027

### Highlights

- **iOS Share Extension** — Share text, links, and content from other apps straight into the BayesChat composer.
- **Rich inline cards** — Interactive SVG charts, maps, places, routes, calendar events, and reminders now appear right inside replies, alongside a redesigned Weather card with gradient icons and temperature range bars.
- **Interactive showcase conversations** — Explore sample chats in all 22 languages with smooth paging before connecting your own API key.
- **Redesigned session and reply statistics** — Inspect usage with a treemap, trend chart, and step waterfall, plus clearer prompt cache hit tracking across providers.
- **Two-tier memory** — Hybrid memory retrieval with free-form convergent tags and decoupled pipelines keeps long-term context accurate across conversations.
- **Smarter conversation titles** — Auto-generated titles run independently from memory and summarize the full conversation instead of drifting toward the latest turn.
- **Upgraded context compaction and prompt caching** — More stable prompt cache hits, stepped tool clearing, and compaction that folds all completed turns cleanly.
- **Model reasoning setup panel** — Configure per-model reasoning levels with a new dedicated setup panel, fully localized across 21 languages.
- **Unified setup guide and refreshed Pro paywall** — A swipeable 6-page onboarding flow with split Guides, Contact, and About sections, plus a streamlined paywall leading with unlimited messages and providers.
- **Everforest theme and cohesive colors** — A new Everforest preset joins the lineup, presets bundle their own accent and bubble colors, and assistant code blocks now follow your active theme.
- **Smoother 120Hz streaming with auto-follow and polished work trace** — Native spring auto-follow scrolling, active step shimmer with a progress spine, smooth step expansion, and touch-revealed copy buttons on blockquotes and tables with unified soft haptic feedback.

### Also in this update

- Hardware keyboard shortcuts — Shift+Return and Option+Return insert a line break, and Command+Return sends.
- Reliable iCloud backup and restore — Prevents overlapping automatic backups and preserves import and title metadata across restore.
- Better export and import — Snapshots all map previews, supports adaptive dark HTML export, preserves attachment indices, image MIME types, and SVG documents, and fixes card PDF and Markdown export.
- Accessibility and controls — Added an optional Accessibility toggle to unify panel close buttons, expanded hit areas on dismiss and guide controls, and improved Reduce Motion support.
- Everyday polish and fixes — Fixed background-resume scroll shifts, waiting dots and partial card markers during streaming, cold-launch scroll positioning, web source favicon layout shifts, weather city geocoding, attachment preservation when editing messages, history drawer left-edge gestures, theme and composer contrast details, iPhone Duo cover screen layouts, and updated 21-language localizations.

Features in this release: [iOS Share Extension](FEATURES.md#share-extension), [Interactive SVG chart cards](FEATURES.md#inline-chart-cards), [Place, route, calendar, and reminder cards](FEATURES.md#rich-action-cards), [Interactive showcase conversations](FEATURES.md#showcase-conversations), [Model reasoning setup panel](FEATURES.md#reasoning-setup-panel), [Touch-revealed quote and table copy buttons](FEATURES.md#blockquote-copy-button).

---

<a id="202"></a>
## 2.0.2 — December 27, 2026

### Highlights

- **Swipe anywhere to open history** — The history drawer now opens from a rightward swipe that starts anywhere in the chat, not only from the screen edge; tables, code blocks and the composer's footer keep their own sideways scroll, so a swipe over them no longer opens the drawer.
- **Titles that reflect the conversation** — Conversation titles now weigh the latest reply alongside the question, so a title says what the conversation covered, not only what was asked.
- **The system prompt switch on every plan** — The prompt template picker now carries the per-chat system prompt switch on every plan, so a chat that had it turned off can be switched back on from the composer.
- **We may ask for a rating** — BayesChat may ask for an App Store rating after you share or export a conversation, and never more than three times a year.

### Also in this update

- The composer's prompt pill now greys out when a chat will not send its system prompt, instead of staying lit for a request that leaves the prompt out.

---

<a id="201"></a>
## 2.0.1 — December 25, 2026

### Highlights

- **Share the turns you pick, export as a long image** — Conversations can now be shared as a long image. The share icon on a finished reply opens a picker with that turn selected; choose the rest, tap Next, and export as a long image, Markdown, HTML or PDF. The turns you pick are laid out at phone width and rendered at 3x so the type, line length and code blocks match the chat.
- **Import chats from other apps** — Settings -> Data -> Import Chat History lists supported apps, including Kelivo, and choosing one opens its official export, processed on the device only. Imported chats keep text, reasoning, timestamps, pictures and documents.
- **MCP server directory** — The MCP screen now recommends some commonly used MCP servers. Each row opens a guided connect that says where your words travel, links to where the key is made, and proves the server answers before saving.
- **Weather, built in** — A built-in weather tool reads current conditions and a short daily forecast for any place or your position from Open-Meteo, with no key or account. Reply cards show the place, live temperature, feels-like, humidity, wind and the next days.
- **Map links open as cards** — A map link in a reply becomes a tappable card with the place, a map preview when coordinates are present, and a button that opens it in Amap, Apple Maps, Google Maps or Baidu Maps.
- **Reply footer and Reply Statistics** — The reply footer now carries Reply Statistics, copy, share and a more menu with retry and delete. Figures moved into the Reply Statistics panel, and deleting a message asks for confirmation in a system alert.
- **Prose typography** — Replies draw in Regular weight with softer near-black ink on light themes, and line height follows the text size. Headings, paragraphs, lists, quotes, code and tables share one rhythm, and bullets and heading levels gain spacing.
- **Export chats as images** — Export Chat History now offers Image for any selection: one opens as a long PNG, several arrive in one zip of long PNGs.
- **A simpler Data screen** — Settings -> Data is now two rows: Export & Import, one page for exporting and importing conversations, and Backup & Restore. The Model Catalog moved to About.
- **Clean up at launch** — Temporary copies left by interrupted backups, imports and unfinished shares are cleared when the app launches, and each job removes its own files when it ends, so unused data no longer piles up in storage.

### Also in this update

- Turn picker rows wear one check ahead of the prompt, the history panel gives a soft tap as it opens and closes (following Haptic Feedback), the send button is a 36-point disc, and citation fixes leave internal pointers and image links out.
- Imported chats wear one native import mark, source chips scroll without dragging the sidebar, Chatbox backups keep their own times and pictures, and DeepSeek, ChatGPT, Grok and Open WebUI marks stay visible in dark themes.
- On Launch is gone: a cold start always opens a blank new chat, and a running app reopens where you left it. The Imported filter drops All Sources, and import screens no longer show skip counts or the privacy caption.
- PDF exports no longer add blank pages, code blocks in shared images and PDFs wrap instead of clipping, and shares hand the system a temporary PNG.
- Switching between light and dark with the system now updates the whole page at once, the import flow and paywall use the app's themed surfaces, and the Amap mark in the MCP directory is a circle.

Features in this release: [MCP server directory](FEATURES.md#mcp-directory), [Weather tool and redesigned weather cards](FEATURES.md#weather), [Map link cards](FEATURES.md#map-cards), [Reply footer and Reply Statistics](FEATURES.md#reply-statistics), [Import chats from other apps](FEATURES.md#import-chats), [Export and share conversations](FEATURES.md#export-share), [Temporary file cleanup](FEATURES.md#temp-cleanup).

---

<a id="200"></a>
## 2.0.0 — December 12, 2026

### Highlights

- **Built-in tools** — Sixteen tools in six families need no key and no server: search, page reading, calendars, reminders, location, places, travel time and questions back to you. They sit in the same picker as your MCP servers.
- **Mark Sources for replies** — Each sentence that rests on a web page carries a number, and the row under the reply lists every page with its icon, title and address. Tapping a number opens the page. An address written from memory is never marked.
- **Work trace** — A turn's thinking and tool calls fold into one line however many rounds it took, saying how long it thought and how many tools it called. It stays after the turn ends, and opens for every call and its result.
- **Session Statistics** — The ring above the input opens the window's own account: how the context splits between system prompt, tools and messages, the cache hit share, the first-token wait and the reply speed.
- **Context window per model** — The model editor takes the window as a number, with six presets one tap away. Left alone it comes from the provider, then models.dev, then 128K, and a value you typed is never overwritten.
- **Compact** — Compact in the + menu folds the conversation into one summary and leaves a rule where it happened, stating what the fold was worth. The summary is sent as its own block in front of your prompt. It is Pro.
- **Typography** — The answer is set again: one slider from 12 to 21pt with 16.5 as the default, a body weight of 350, a quieter ink for the steps under the answer, and 16pt of margin on each side.
- **A slimmer row above the input** — The row went from five controls to two: the context ring and the chat's preset. Parameters, reasoning, memory and prompt fold behind an arrow and stay folded across launches.
- **Starter questions in presets** — A preset can carry the questions asked most often. They sit under an empty chat, and tapping one types it into the composer rather than sending it. Presets are Pro.
- **Chats filed by preset** — A chat is filed under the preset its first message ran with, so changing a parameter later does not move it. The conversation list can be filtered to one preset.
- **iCloud sync and backup** — Keys and MCP tokens sync through iCloud Keychain, off until asked for. A backup is one encrypted file in your own iCloud Drive, checked item by item before it is trusted, restored merged or replacing everything.
- **Error card** — When a turn fails, one card appears with the reason and the one button that fixes it: retry, unlock, or another model. A dropped connection fails at once; throttling and 5xx retry on their own.
- **Smarter titles** — Titles arrive once a conversation has fallen quiet, named from the whole topic rather than the opening question, on a model of your choosing. Long-press to name one yourself.
- **A smoother typewriter** — The reply reveals at the model's own speed on every device: slow frames keep their time, pinned bubbles stop jittering, and repaints no longer flash the answer blank.
- **Background tasks, tamed** — The continue-processing job is claimed only once the app has actually left the screen, so an answer you walked away from can finish, while the system's task card no longer barges into a chat.
- **Pro trial** — Three days of Pro, taken when asked for: the clock starts at the tap, every Pro feature is on for 72 hours, one Apple ID can take it once, and the membership row counts down the last hour.

### Also in this update

- This release carries 473 recorded changes; the built-in tool families each gained settings, write-approval levels and their own picker rows.

Features in this release: [Eighteen built-in tools](FEATURES.md#built-in-tools), [Asks before it writes](FEATURES.md#asks-before-writes), [Cited answers — Mark Sources](FEATURES.md#citations), [Work trace](FEATURES.md#work-trace), [Compact — context compaction and prompt caching](FEATURES.md#compact), [Context window per model](FEATURES.md#context-window), [Session Statistics](FEATURES.md#session-statistics), [Smart titles](FEATURES.md#smart-titles), [Error card and automatic retries](FEATURES.md#error-card), [Clear context](FEATURES.md#clear-context), [Chat preferences and notifications](FEATURES.md#chat-preferences), [Typography settings](FEATURES.md#typography), [iCloud Key Sync](FEATURES.md#icloud-key-sync), [Automatic iCloud Drive backup and restore](FEATURES.md#icloud-backup), [Free plan](FEATURES.md#free-plan), [3-day Pro trial](FEATURES.md#pro-trial).

---

<a id="119"></a>
## 1.1.9 — November 22, 2026

### Highlights

- iPad has a chat list that stays open beside the conversation in both orientations, and the chat is set as a centred reading column instead of running edge to edge.
- Settings opens as a centred sheet on iPad and closes with Done, and the new chat, history and Settings commands work from a hardware keyboard or the menu bar.
- On an iPhone Duo the cover now uses the whole screen and the unfolded portrait gives the chat a real column beside the list, and folding or unfolding keeps the same conversation loaded instead of rebuilding it.
- Reasoning and tool output read as annotations in the transcript: a thin accent rule and secondary text instead of filled cards, so the answer stays the thing you see first.
- The model panel is one list with one search field: Favorites, providers and models all answer to the same search, on every display.

### Also in this update

- Rotating, resizing or splitting the window keeps your place in the conversation, and a reader who was at the bottom stays at the bottom.
- OpenCode and OpenCode Go can be added with just a key: the session header their API requires is filled in for you, and OpenCode Go shows the OpenCode mark.
- The app asks for photo library access only when you choose photos, not when it first opens.
- On iOS 17.5 the setup guide, its close button and the transcript respond to taps again.
- The search field on the Duo's cover uses the system Liquid Glass capsule.
- The input box stays on the keyboard's top edge in an iPad window, a Split View column or Stage Manager, and the history button and title no longer sit under the window controls.
- Table rows with several prices keep their columns instead of collapsing into one long cell.
- A background task that finishes after you switch conversations closes its card as a complete sentence.
- A model picked right after adding its provider is the model the chat sends with.
- Fixed a fold that left the cover on the sidebar layout, a Settings gear that did not open Settings on the Duo, and a rotation freeze on the Duo.

Features in this release: [Search, favourites and history list](FEATURES.md#history-search), [iPad and iPhone Duo layouts](FEATURES.md#ipad-duo).

---

<a id="118"></a>
## 1.1.8 — November 2, 2026

### Highlights

- The model knows what time it is: every message carries the local time it was written, and the date, time, weekday and timezone prompt variables are gone.
- That time travels with the message instead of the instructions, so a conversation no longer rewrites its own system prompt every minute and the prompt cache keeps answering from where it left off.
- About has a page on Bayes' theorem: the formula set as a fraction, the minister who never published it, and why a language model is that one line run billions of times.

### Also in this update

- Contact Developer opens a draft with the app version, device model, iOS version and app language already in the body.
- The support address is now support@bayeschat.xyz, in About and on the privacy and terms pages.
- Scrolling text stops exactly at the input box: the card's shadow no longer spills a hazy band above its top edge.

Features in this release: [Time-aware messages and dated conversations](FEATURES.md#message-time), [Bayes' Theorem page](FEATURES.md#bayes-theorem).

---

<a id="117"></a>
## 1.1.7 — October 29, 2026

### Highlights

- Reasoning has its own panel now: it offers only the levels your model really takes, and shows the exact request it is about to send.
- An endpoint the app has never seen can describe itself: Try smart detection reads the model's own chat template, lists the levels it finds, and remembers that answer for the model.
- The provider and model lists keep themselves current, so a vendor that joins the app's public catalogue appears in Choose Provider without a new version, icon and all.
- Conversations are dated: a chat that runs past midnight is split by day, and Today, Yesterday and older dates are named the same way in the conversation list.
- Memory shows what it just learned, in a capsule that lifts off the pill above the composer and cycles through the entries in your own words; each note now holds up to 1,000 characters.

### Also in this update

- Scrolling, the typewriter and every animation now run at the phone's full refresh rate instead of being held at 60 frames a second, so a fast flick through a long list stays smooth.
- Opening the keyboard no longer sets off a paste banner.
- A table that streams in keeps every column: a price inside a cell used to swallow the rest of its row and clip the last column past the screen edge until the chat was reopened.
- The lines you are reading stay still while the answer above them grows, shrinks or swaps its cards.
- The catalogue of models and their reasoning levels updates itself once a day in the background, and Reasoning Support in Settings says what it knows, when it last checked and what changed.
- Verify & Fetch Models replaces a provider's model list instead of appending to it, and a model you typed by hand is marked Manual and survives the refresh.
- Each provider receives its thinking control in the shape it documents, from OpenRouter's nested object to Claude's adaptive thinking, and a model is only offered levels its endpoint publishes.
- Claude's thinking summaries are requested explicitly, Max is reachable on DeepSeek and Kimi, and Off on a model that cannot stop thinking sends nothing at all.
- No reasoning level is sent until you pick one, so a fresh install no longer overrides every model's own default.
- Adding a provider is one Cloud list in one order, with a Magpie preset and OpenCode's own mark; Azure is gone, because its address needs a resource name nobody can guess.
- Long-pressing your own message opens the system's own menu, Copy and Edit and Delete, with a haptic tick and above the message instead of covering it.
- Everything quiet in a conversation sits on one small-type scale, so times, dates, model names and token counts stop competing with each other.
- A chat preset carries one set of parameters, keeps the card order you arranged, and a prompt can be renamed or edited from the preset itself.
- Every generation parameter has its own switch, values you tuned are kept when you switch them off, and Top P is no longer sent beside Temperature.
- A long answer asked for while the app is open keeps running after the phone is locked, and the system's card appears only once you actually leave the app.
- What's New is a real system sheet with the system's dim, corners and swipe, and About opens the same sheet.
- A gateway that refuses a request because it is momentarily full is asked twice more before the error is shown.
- A photo you sent keeps its thumbnail size for the whole turn, a long prompt keeps one height while the reply streams, and bold text on your own bubble stays white.
- Regenerate is gone from the menu on your own message: editing the prompt and sending it again is the same thing.

Features in this release: [Provider catalogue with live updates](FEATURES.md#provider-catalog), [Model catalogue and reasoning capabilities](FEATURES.md#model-catalog), [Add your provider to the public catalogue](FEATURES.md#add-provider-pr), [Reasoning levels and reasoning panel](FEATURES.md#reasoning), [Haptic feedback](FEATURES.md#haptics).

---

<a id="116"></a>
## 1.1.6 — October 22, 2026

### Highlights

- **Background runs no longer get cut off** — the Lock Screen card keeps counting up through slow tool calls instead of freezing on one percentage, which was making iOS end the run early, and an interrupted turn is saved in full before the app is suspended
- **One signal when it finishes** — the completion notification now waits until the answer, its AI title and any new memory are all saved, so it arrives together with the card instead of while the card still says it is finishing
- Bold text, lists, tables and formulas stream in with the same steady typewriter fade as plain paragraphs, and no longer arrive in small bursts
- Reply typography is aligned with the rest of the app: Chinese prose is no longer washed out, formulas sit at body size, headings step 22/20/18, and bold stands out by weight and ink
- Exported HTML and PDF always use the light palette, so a dark-mode device no longer produces a dark page

### Also in this update

- The completion notification that keeps a record no longer lights up the screen or makes a sound on top of the Lock Screen card; when no card was shown it still alerts you normally
- A conversation opened from a notification keeps its jump-to-bottom button wherever you leave it, instead of showing it only above one point in the middle of the chat
- The exported document's title no longer uses a synthesised bold that smeared Chinese strokes
- A reply that follows a heading no longer draws its first words at heading size
- An answer that is still being written no longer flickers when a reasoning block, its text and a tool call are all on screen
- A DeepSeek V4 tool round keeps going instead of stopping on an error asking for its reasoning to be passed back, including the rounds where the model thought nothing at all
- A second message in a DeepSeek V4 conversation with tools no longer gets the same rejection, because the earlier turns keep their thinking
- A table that is still arriving keeps every row it has shown, instead of settling with the header and losing the rows that were mid-paint
- A reasoning card that is expanded while it streams no longer opens with a blank line
- The close button on the setup guide and on the chat preset suggestion now dismisses the card

---

<a id="115"></a>
## 1.1.5 — October 20, 2026

### Highlights

- **Background replies on iOS 26** — a reply or a tool run keeps going after you leave the app, with progress on the Lock Screen and in the Dynamic Island
- **Completion notifications** — turn them on in Settings to be told when a run finishes while you are away, and tapping the alert opens the conversation that finished
- **Parameters pill** — the sliders entry point is back beside the reasoning pill, and its label only shows the values you changed from the defaults
- **Titles and memory in one run** — an AI title and any new long-term memory settle inside the same background run as the answer, so the conversation is complete when you return

### Also in this update

- Tool runs keep their provider credential while the screen is locked, so the next model round no longer fails with an authentication error
- A model that stops after its tools without writing a final answer now offers Continue instead of ending silently
- The background task card switches to Done together with its completion icon
- The jump-to-bottom button returns as soon as a background reply settles, without reopening the conversation

Features in this release: [Background tasks and Live Activity](FEATURES.md#background-tasks).

---

<a id="114"></a>
## 1.1.4 — October 19, 2026

### Highlights

- **Memory, a Pro feature** — remembers durable facts and preferences from your chats and applies them in new conversations, all on this device
- **Retried tool calls** — a failed tool call is retried in place, with the card showing which attempt is running and how long until the next one
- **Concurrent tool calls** — several tool calls in one round now run in parallel, so tool-heavy turns finish sooner
- **Tidier user messages** — your own text and photos now fold to one shared height instead of stacking, and a single Show more control opens or closes both
- **A tidier composer** — the two parameter pills are now one, labeled with the reasoning level, with a Memory pill that switches memory on or off for this chat

### Also in this update

- Settings split into Chat and Tools — Chat keeps how a reply reads, Tools holds retries and how tool results are handled
- Photos in your own messages keep the order you picked them in
- The reply typewriter holds a steadier pace as text streams in
- The five built-in starter prompts are gone; your own presets and saved conversations still work
- Stop stays armed when a stream finishes
- Picking a preset now applies the preset you picked
- Deleting a memory lands immediately, and the Memory row is locked for non-Pro users
- Pro opens from the free-limit alert
- The theme row keeps its place while you pick a theme
- Closing Settings or swiping a sheet away no longer flashes the page black or drops a shadow for a frame

Features in this release: [Two-tier Memory — on-device long-term memory](FEATURES.md#memory), [22 languages](FEATURES.md#localisation).

---

<a id="113"></a>
## 1.1.3 — October 14, 2026

### Highlights

- **Custom providers** — OpenCode gateways (Go and Zen) now work end to end: each model is routed to the protocol it expects, and the per-conversation session header is handled for you
- **Gemini fixed** — Gemini providers could neither chat nor list models because they pointed at a path that does not exist; they now use Gemini's OpenAI-compatible surface, and providers you already saved correct themselves
- **Provider edits apply immediately** — changing a provider's URL, key, or headers now takes effect on the next send, regenerate, edit, or title instead of waiting until you reselect the model

### Also in this update

- Custom Headers support the {session_id} and {model_id} placeholders, with OpenCode and LiteLLM examples, and a crash when removing a header row is fixed
- Jump-to-bottom stays available while generating, and no longer appears for short replies that already fit on screen
- Pinned messages hold still while reasoning or tool cards expand and while a reply streams
- Fixed a card collapse tap that could read as dead while reasoning was painting
- OpenCode presets are gone from the provider picker; those gateways are still added by hand with their base URL

Features in this release: [Custom providers and per-provider headers](FEATURES.md#custom-providers).

---

<a id="112"></a>
## 1.1.2 — September 2026

### Highlights

- **Full-resolution attachments** — tapping a photo opens the original image, not just the compressed preview
- **Clearer error messages** — failed requests show the server or gateway error instead of an empty bubble
- **Community links in About** — Discord and X under Support, with wording aligned to the website

### Also in this update

- What's New card once after each marketing-version upgrade (cold launch)
- History drawer reopens near the conversation you just selected

Features in this release: [Unified setup guide, showcase and What's New](FEATURES.md#onboarding-whatsnew).

---

<a id="111"></a>
## 1.1.1 — September 2026

### Highlights

- **Smarter composer** — auto-growing input, full-screen editing, and keyboard Send; the expanded editor sits flush above the keyboard
- **More stable pinned follow-ups** — expanding reasoning/tools or watching the reply stream no longer jumps the pinned bubble
- Copy from expanded reasoning and tool cards
- **Lighter chat typography** — markdown headings and emphasis use softer font weights for easier reading

### Also in this update

- Just-captured photo shortcut at the top of the plus menu
- Smoother session titles (full size, centered when short, scrollable when long) without scroll jank during the typewriter
- Fewer blank flashes when changing theme or closing Settings
- Faster photo-library attach feedback; steadier empty-state preset layout
- Refined composer chrome and history-drawer settings gear alignment

Features in this release: [Composer](FEATURES.md#composer).

---

<a id="109"></a>
## 1.0.9 — August 27, 2026

### Highlights

- **Hamburger menu with slide-out history drawer** — navigate between chats with a single swipe; settings moved into the drawer for cleaner space
- **Long-press context menu on your own messages** — edit, copy, or delete with a centered confirmation
- **Tool result size badges** — each tool call now shows how large the result was, and when a long result was trimmed before sending, it displays both original and sent sizes
- **Tool result limit raised to 20,000 characters (up from 6,000) and Max Tokens default raised to 20,480** — your tools and replies have more room before anything gets trimmed
- **Advanced reasoning options** — choose XHigh or set a custom reasoning effort level; "Off" now correctly disables reasoning for each provider

### Also in this update

- Keyboard-to-composer animation rewritten — one smooth lift drives the keyboard, composer, and chat content together; no more multi-phase bounce on first show
- Send-pin flash eliminated — your message bubble lands instantly at the top without the brief flash at the bottom
- Scroll-to-bottom button glides instead of drags — long jumps now pre-wait for tiles to rasterize, then ease in with a smooth curve
- Third-party keyboards stay stable — cold start and warm re-show pushes no longer drift or bounce
- Fixed header replaces the native nav bar — title bar flash on iOS 17/18 is gone
- Copy feedback and message menu actions restored after a stream finishes
- 汉堡菜单 + 滑出式历史抽屉——在对话间滑动切换，设置移入抽屉，界面更清爽
- 长按自己发送的消息弹出操作菜单——编辑、复制、删除，确认居中显示
- 工具结果大小标记——每个工具卡片显示返回结果大小，结果被截断时同时显示原始和发送大小
- 工具结果上限提升至 20,000 字符（原 6,000），Max Tokens 默认值提升至 20,480——工具和回复有更多空间
- 高级推理选项——可选 XHigh 或自定义推理强度；"关闭"现在对每个提供商正确禁用推理
- 键盘-输入栏动画重写——键盘、输入栏和聊天内容同步抬升，不再有双阶段弹跳
- 发送气泡闪烁消除——消息瞬间到达顶部，不再有底部闪现
- 回到底部按钮更流畅——长距离跳转先等待瓦片光栅化，再平滑缓入
- 第三方键盘更稳定——冷启动和热重显不再漂移或弹跳
- 固定顶栏替换原生导航栏——iOS 17/18 标题栏闪烁已消除
- 流式输出结束后复制反馈和菜单操作已恢复

---

<a id="108"></a>
## 1.0.8 — August 17, 2026

### Highlights

- **Chat themes** — pick a preset with a live preview; your message bubbles and the top bar follow your look
- **Keyboard-friendly chats** — the latest message stays visible above the keyboard, even on the first keyboard call-up
- Attach multiple photos at once from your photo library
- **Backup & Restore** — export your chats, providers, prompts, and settings to a file, and restore them anytime; nothing you have is deleted and API keys never leave your device

### Also in this update

- Smoother replies — no more stutter when a response finishes
- More reliable tool integrations (MCP) — stable streaming sessions and cleaner tool definitions
- Empty new-chat pages — starter cards lift above the keyboard so they're never covered
- Share sheet fix — sharing now appears right away over Settings on the latest iOS
- Tool call details — each tool card shows how large the result was (e.g. 12.4K), and when a long result was trimmed before sending, it shows the original and sent sizes
- Tool result settings — turn result trimming on or off and hide the size readout, under Settings → Chat
- 聊天主题——预设主题实时预览，你的气泡和顶栏同步换装
- 键盘友好——任意键盘弹出时，最新消息都保持可见，首次呼出也不例外
- 一次从相册多选多张图片
- 备份与还原——聊天、模型、提示词和设置可导出成文件并随时还原；不会删除任何现有数据，API 密钥永不离开你的设备
- 回复更流畅——流式输出收尾时不再卡顿
- 工具集成（MCP）更稳定——流式会话更可靠，工具定义更规范
- 新会话空页面——键盘弹出时起始卡片自动上移，不再被遮挡
- 分享面板修复——最新 iOS 上分享面板现在会立即在设置页上方弹出
- 工具调用详情——工具卡片会显示返回结果的大小（如 12.4K），结果被截断时同时显示原始与发送大小
- 工具结果设置——在“设置 → 聊天”里可以开关结果截断，以及是否显示结果长度

Features in this release: [Themes and accent colours](FEATURES.md#themes), [Backup and restore](FEATURES.md#backup-restore).

---

<a id="107"></a>
## 1.0.7

### Highlights

- **Clearer tool calls & reasoning** — live arguments while tools run, cleaner JSON, no text jump when you expand or collapse cards
- **Pick up where you left off** — reopen the chat you were in after restart; fewer blank screens after long background

### Also in this update

- Smoother Settings scrolling
- More reliable jump-to-bottom after status-bar layout jumps
- 工具调用与思考卡片更清晰——工具运行时可看参数，JSON 更易读，展开/折叠时文字不再跳动
- 接着上次聊——重启后回到你离开时的对话；长时间挂后台后再打开，更少白屏
- 设置页滚动更顺滑
- 状态栏布局变化后，回到底部更稳定

---

<a id="106"></a>
## 1.0.6

### Highlights

- **Completely new rendering engine** — much smoother scrolling and far less CPU, even on long chats with code, tables, or math
- **Better prompt caching** — much shorter Time to First Token (TTFT), so replies start sooner on supported providers
- **Redesigned reasoning & tool UI** — quieter and less distracting while you read the answer
- **Unified Reasoning effort** — one clear setting in Settings and Chat Presets for how hard the model should think

### Also in this update

- Standard iOS edge-swipe to open chat history
- Finer font-size control
- Markdown export, plus an export loading animation
- Rate-the-app link on the About screen
- iPhone locked to portrait; iPad layout fixes after rotation
- Fixes for Chat Preset select/deselect and related config restore issues
