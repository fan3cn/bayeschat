# Changelog

All notable changes to BayesChat are recorded in this file.

## [2.0.1] - 2026-12-25

<!-- build 135 | since 2.0.0 (7f99b33) | 7f99b33..932d2eb | 85 commits -->

### New Features

- Exporting conversations as Custom JSON now writes the full conversation, including settings, preset names, compaction summary, message IDs, reasoning signatures, tool calls with web sources and part order, so a BayesChat export imports back intact
- Share is now a turn picker: the share icon on any finished reply opens selection mode with that turn picked, tapping a turn toggles it, Select All in the header picks the rest, and the picked turns export as a long image or Markdown, HTML and PDF (e7ecc83)
- A shared long image is laid out at phone width and rendered at 3x, so its type, line length and code blocks match the chat when the image is viewed on a phone (e7ecc83)
- Document previews now carry a Save button like the picture viewer's: the toolbar hands the open file to the system share sheet, so documents reach Files and other apps just like pictures do (957ab13)
- Imported Chatbox conversations now carry their document attachments too: each file keeps its original name, its untouched bytes and the text Chatbox's own parser extracted for its model, so documents open, preview and continue like any other (638c91a)
- The Custom JSON import format now carries files: version 2 adds an optional attachments list of base64 data plus name, MIME and, for a document, the text its model saw, so converted chats keep their pictures and documents too (d9adfb2)
- Chats from other apps can now be imported: Settings -> Data -> Import Chat History lists the supported apps, and choosing one opens a picker for that app's official export; the file is processed on the device only (fe7dd90)
- An imported conversation keeps its text, reasoning, model notes and timestamps and continues like any other chat; a documented Custom JSON format covers data from apps the list does not (fe7dd90)
- The history surface now gives a soft tap as it opens and closes, on both the sidebar column and the phone's drawer: the system's own impact, once the panel has come to rest, so a drag that springs back says nothing, and it follows the existing Haptic Feedback switch (44146ee)
- The MCP screen now carries a directory of recommended servers (search, page reading, maps and developer tools). Each row is one tap from a guided connect that says where your words travel, links to where the key is made, and proves the server answers before it is saved
- With no MCP server added, the plus in the tool picker opens that directory instead of a blank form, meeting the reader at the moment the model needs a tool they do not have
- The tool pickers' empty MCP state now wears the app's tool mark and a row of the directory's server logos, so an empty section reads as MCP at a glance
- A map link in a reply now draws as a tappable card: the place, a map preview when the link carries coordinates, and a button that opens it in Amap, Apple, Google or Baidu Maps; an Amap link falls back to Amap's web page when the app is not installed (1e006dc)
- Imported chats now carry their images when the export package contains them: DeepSeek's current export, ChatGPT, Grok and Chatbox backups restore the pictures; exports that hold only file references (Claude, Open WebUI, LobeChat, NextChat, TypingMind) import as text only
- A built-in weather tool now ships with the app: current conditions and a short daily forecast for any place or for the user's position, read from Open-Meteo with no key or account to set up (505e61b)
- Weather answers can now carry a card: the model places a weather card where it wants it in the reply, showing the place, the live temperature, feels-like, humidity, wind and the next days, drawn in the body like the map link card, with all the words around it still written by the model (505e61b)
- Weather cards can now carry an hourly forecast too: ask about the next few hours and the tool reads them hour by hour, and the card grows an hourly strip of temperatures and rain chances (505e61b)
- Kelivo backups can now be imported: Settings -> Data -> Import Chat History lists Kelivo and accepts its backup file, restoring each conversation's active version, text, reasoning, model notes and timestamps (932d2eb)

### Changed

- Exported images, HTML and PDF now carry the reply's cards too: a weather marker becomes the forecast card and a map link becomes its card with place and action, instead of a dead marker or a bare URL; HTML keeps the live map preview, while PDF and the share image freeze it into a static image first
- Exported replies in images, HTML and PDF end with one footer line showing the timestamp then the model, wrapping if it outgrows the line and leaving out Chat Preset, prompt preset and provider names because they are private configuration rather than part of the shared conversation
- Sharing is now two steps: the share icon opens the turn picker with a floating bar holding the picked count and a Next button, and Next opens a separate format sheet listing Image, Markdown, HTML and PDF with a short description of each
- In the share turn picker each turn wears one check ahead of its prompt, so picking the user's bubble picks the question and its answer together and a failed or interrupted reply still leaves the question selectable
- The send button is now a 36-point disc with a thin round-capped arrow: a neutral grey disc with a white glyph while the field is empty, and the accent colour once there is something to send, instead of the accent circle faded to 40%
- A reply's figures moved from the footer's model line into a statistics button that opens Reply Statistics as its own panel
- The reply footer now carries four solid 14-point buttons (pie-chart statistics, copy, share and a more menu) at compact spacing; the more menu opens right above its button, and retry and delete live inside it, the same system menu a long-pressed prompt opens
- Deleting a message now asks for confirmation in a system alert with Cancel and Delete side by side, instead of a hand-drawn card at the bottom of the screen
- HTML and PDF exports are now portable documents: HTML is one offline file with inlined math fonts and print-ready styles, PDF is paginated A4 with page numbers, and both put the brand at the top without a bottom footer (e7ecc83)
- The history list's Export action now reads Share and offers a long image for one conversation alongside Markdown, HTML and PDF (e7ecc83)
- Export Chat History now offers Image for any selection: one conversation opens as one long PNG, and several conversations are each rendered as a long PNG and bundled into one zip (8d90c77)
- Settings -> Data is two rows now: Export & Import, one page for the export and the import of conversations, and Backup & Restore; the Model Catalog moved to About (cf431df)
- Tapping the selected source chip in the history's Imported filter now clears it: the list goes back to all imported conversations, and tapping another source switches straight over (10495f6)
- An imported conversation's history mark is now a single icon at the head of the title line: the source app's logo with a mini import arrow on its corner, replacing the capsule under the title; the row's time returns to the title line, and row separators now run the full width of the list (318d08d)
- Imported conversations in the history list all wear the native tray-arrow import glyph in the favourites star's style instead of their source app's logo, and the history's Imported chip and the chat header wear the same glyph (0d3051e)
- Replies now draw in Regular weight with a softer near-black ink on light themes, and their line height now scales with the chosen text size instead of a fixed ratio (3f7638b)
- Spacing inside an answer is now owned by the block above: headings, paragraphs, lists, quotes, code blocks and tables share one gap below, so space no longer doubles between blocks and streaming answers no longer shift when they settle (3f7638b)
- The MCP directory's badge for optional-key servers now reads Key recommended instead of Key optional, recommending the key rather than treating it as skippable (eec93de)

### Fixed

- Exported images and PDFs now draw a complete map preview on a map card instead of capturing the embed's placeholder grid before the map is drawn, shaded to match the export's light or dark palette instead of the device appearance
- Map cards for links that carry only coordinates now name the place through an on-device lookup instead of showing the bare latitude and longitude pair
- A pointer a tool returns instead of a web page no longer counts as a page the answer read: GitHub's file reader and Firecrawl's retained results hand data over as internal addresses, and those no longer appear as empty citation rows (5dc6e64)
- Sharing a rendered conversation image now hands the system sheet a temporary PNG file instead of a raw image, so the sheet's header shows the image preview and filename rather than the app icon
- PDF exports no longer leave a blank page before long replies or an empty trailing page: the PDF layout flows as ordinary blocks instead of unbreakable flex rows
- Code blocks in shared images and PDFs now wrap instead of being clipped at the card edge, so long lines arrive whole (e7ecc83)
- Dead copies of backups, imports and exports no longer pile up in temporary storage: files a killed backup or an unfinished share left behind, including the unencrypted half of an encrypted backup, are now removed at launch and when each job ends, so storage stops creeping up (590c240)
- LobeChat v7 exports no longer count their container sessions as skipped conversations: the sessions that hold the imported topics are containers, not conversations of their own (52008e5)
- The history's imported-source chips no longer let a sideways drag slide the sidebar away: the source bar under the Imported filter now claims its own drags for scrolling, exactly like the preset chip bar above it already did (52b3e51)
- Chatbox imports now keep the conversations' own times: sample conversations that ship with Chatbox carry zeroed message timestamps, so those sessions now show the creation date Chatbox recorded for them instead of the moment of import (e98b378)
- Chatbox backups now restore the pictures they carry: the backup's resource list keys each picture under a name the importer never looked for, so referenced pictures were skipped and the imported conversation showed text only (e98b378)
- Following the system between light and dark no longer leaves the page in two appearances at once: the title bar and the page behind the input box stayed in the old one while the conversation had already switched, until the app was reopened or the system appearance toggled again
- A photo in a tool's result no longer counts as a page the answer read: image addresses from place searches stay out of the citation row, so one map search no longer fills it with picture links (5e3d6b1)
- DeepSeek, ChatGPT, Grok and Open WebUI's marks no longer vanish on a dark theme: the import page's app list and the history list's imported-from badge draw them in the theme's text color instead of the flat black their assets ship (447e9e6)
- Amap's mark in the MCP directory is now a circle like the rest of the list: its asset was a transparent canvas holding a rounded-square mark, so the circular clip cut its corners into an N-sided outline; the mark now fills its canvas and clips to a disc (97e1b8e)
- The pages that drew the system's colors now wear the app's theme: the import flow's source list, guide sheets, preview, completion panel and the paywall all sit on the themed canvas and surfaces (a4cc551)

### Removed

- The import screens no longer show skip counts: the preview's combined total and the result panel's row counted different things and disagreed with each other, and what they counted (empty shells, retired regeneration branches, empty responses) is nothing a reader can act on (0d6cfb0)
- The On Launch setting is gone. A cold start now always opens a blank new chat, and when the app is still running it reopens exactly where you left it, whether that was the conversation or the blank page (23dad01)
- The history's Imported filter no longer shows an "All Sources" chip under the main bar: the Imported chip already is that state, and the extra chip lit up at the same time as a picked source app (10495f6)
- The import page no longer ends with the caption "Your files never leave this device." under the Custom JSON section; the list simply ends with its rows (3d7bbb0)

## [2.0.0] - 2026-12-12

<!-- build 72 | since 1.1.9 (4a67897) | 4a67897..fb0b52d | 484 commits -->

### New Features

- A "Send a Message" card now follows the setup guide: with a model ready, three tool-free questions sit on the blank page and tapping one fills the message field. It retires for good once the first message lands, leaving the Chat Preset card as the next step (81721b2)
- Titles can run on a model of the reader's choosing: a row under the Auto-Summarize Titles switch opens the chat's own model panel to pin one, used even when another provider answered the conversation; with no pin, or one that no longer resolves, each conversation's own model names it (58a0351)
- Long-pressing a conversation in the history list now offers its two title actions: one types a name of the reader's own, which the app then never revisits, and one asks for the summarized title right away, whatever the queue's pacing would have been
- Pro has a 3-day free trial that starts only when the reader asks for it, taken as a free in-app purchase: it runs for 72 hours with every Pro feature on, cannot be taken twice by the same Apple Account, and the paywall shows its state and a reminder while the last day runs (2b564b5)
- Web Search is built in: turn it on in the tool picker and the model searches the public web with no API key, no MCP server and no account, and the pages it read become the same citation numbers and source rows any search tool produces (096f601)
- Read Page is built in beside Web Search: turn it on and the model opens the pages a search named or the user linked, with the same no key and no server, reads the text a person would see, and the page it read becomes a source the reply can cite (d820543)
- Calendar is built in: with Calendars and Calendar Events switched on, the model reads this iPhone's own calendars and the events in a window you name, filtered by calendar or by text, and the system asks for access the first time a question needs it (d15c137)
- A reply marks the web pages it leaned on: a small number sits after each sentence that rests on one, and the row under the answer lists every page it read, with the site's own initial, the title it came back with and a line of what it said (7ba0f26)
- Tapping one of those numbers opens the page it names, and tapping the row lists them all in the same order the answer cites them, so the number in a sentence and the number in the list are the same page (7ba0f26)
- One switch turns the marks on, in Settings under Chat, and it is off until it is asked for: it adds a short instruction to every request that can use tools, and it is what makes a model leave a marker behind at all (7ba0f26)
- The marks work for any tool that returns web pages, not only for one declared to be a search engine, because nothing asks which server is one: Exa, Tavily, Brave. AnySearch and a server added later all report their pages the same way (7ba0f26)
- A page whose address the model wrote from memory rather than from a result is not marked at all, so a sentence can be left without a number but never with a number that points at a page the answer never read (7ba0f26)
- Ask You is built in: turn it on in the tool picker and the model can stop mid-answer to put up to four questions on a card, with options to pick or a field to type in, and it carries on in the same turn with what you chose instead of guessing or ending the reply to ask in prose (f4217e8)
- Location is built in: turn it on and the model reads where you are once, as coordinates with their accuracy, whether the fix is precise, and the city when the system can name it, so a question about somewhere nearby gets an answer about your street rather than an average reader's (620ecb2)
- Places is built in: the model turns a name or an address into coordinates, a street address and the area it belongs to, using the same map data the Maps app has on this iPhone, so "where is that" stops being a guess (b80e7a5)
- Travel Time is built in: two places and a way of getting there come back as a duration and a distance, with the route's name when it has one, so "how long does it take to get to the airport" is answered from the phone's own routing (b80e7a5)
- New Event and Delete Event are built in: the model can put an event in a calendar you name, or remove one you point at, and before anything is written a card shows the event, its hours, the calendar and the account (f70b8dc)
- The tool picker gathers the calendar tools under one Calendar row that says how much of the family is on and switches all of it at once, and opens onto the four tools so each can still be switched on its own (b1a2e6a)
- Update Event is built in: the model can move, rename, extend or re-file an event you point at, and the card it asks with shows what changes rather than the finished version (416585f)
- The tool picker gathers the location tools under one Location row that says how much of the family is on and switches all of it at once, and opens onto the three tools so each can still be switched on its own (1e5ab5f)
- A place in a result carries its own Maps link, so a name in a reply can be opened in Maps with that exact place pinned rather than a namesake, and a trip carries a directions link in the way of travelling that was asked for (1e5ab5f)
- Reminders is built in: with Reminders switched on, the model reads this iPhone's own lists and what is due: today, overdue, or everything still open, the tasks with no date included, and the tasks it reads are tasks, not calendar events (ad9e595)
- New Reminder is built in: the model adds a task to a list you name, with a day or a day and a time, an alert at the due moment or at a morning hour, a priority and a repeat rule, and a card shows the task, its day, its list and the account before anything is written (ad9e595)
- Complete Reminder is built in and asks nothing first: ticking a task off is the one change the Reminders app itself makes with a single tap and it can be undone, and a repeating task answers with the date it rolled on to (ad9e595)
- Delete Reminder is built in: removing a task you point at stops its repetition too, says so before it happens, and leaves it recoverable in the Reminders app's Recently Deleted for 30 days (ad9e595)
- A chat preset can carry the built-in tools too: the row that said MCP is now Tools and opens the same picker the composer draws, built-in families and MCP servers side by side, so a preset can start a conversation with Web Search or the Calendar already switched on (5702d2d)

- Keys can follow you through iCloud Keychain: one switch under Settings' Preferences keeps the provider keys and MCP tokens you typed on your other devices signed in with the same Apple ID, off until you ask for it, and turning it off takes them out of iCloud and leaves them on this iPhone (8b224da)
- Web Search asks Exa first and keeps Bing and DuckDuckGo behind it: Exa's key-less endpoint needs no account and answers with whole passages from the page rather than the one snippet a result list chose to show (51af1a8)
- AnySearch and 360 are wired up beside those three without being in the search order, so either can be measured from the workbench before it is promoted (51af1a8)
- Fetch Page reads a long page in windows, and the result hands back the offset where it stopped, so a model can read past the first 8,000 characters instead of answering from the opening alone (6e35ea3)
- Fetch Page reads PDFs on the device, with the same engine that already reads a PDF added to a chat, so a paper or a report no longer comes back as a file the app refuses (6e35ea3)
- Settings' Tools screen holds one policy for each of the two web tools: which engines a search may ask, and whether a page this device cannot read may be handed to Exa (6e35ea3)
- The picker's two web rows open those settings from the row itself, the way the family rows do, and keep the switch for switching (6e35ea3)

### Added

- Tables in a reply carry a small copy button in their top corner, which puts the table on the clipboard as markdown ready to paste anywhere markdown is accepted; it is not drawn until the table is touched, and leaves with the table's own scrollbar, a second after it stops moving (32cbf9c)
- The offer marks the feature that was tapped: that row is scrolled into view and ringed a beat after the sheet opens, and the page is otherwise the same list, price and buttons every entry point gets (fb7c7e7)
- A 3-day trial that runs out is announced once by a notification, at the moment it ends, or at nine in the morning if that moment is overnight, and tapping it opens the offer; buying Pro withdraws it (067b904)
- Key Sync is a Pro feature: the switch on the Keys page carries the Pro pill on the free plan and turning it on opens the offer, while turning it off still stops the uploads on a plan that lapsed, so the shared copy can be taken back out of iCloud (a236664)
- The Keys list behind that switch stays on every plan, because it is the only screen that shows a stored key or deletes one (dd8c9e4)
- iCloud Backup is a Pro row: one label on both plans and the Pro pill with one chevron, like MCP's, instead of a bare lock, and the page behind it no longer carries a second upgrade button (a236664)
- From iCloud is not gated: a backup written during a trial, or before a plan lapsed, is still restorable, because the file is the reader's own data (dd8c9e4)

- Settings has a Built-in Tools section, and its first setting decides how often those writes ask first: every time, only before a deletion, or bypass, which writes without asking at all, deletions included (9a82bab, 90c99f0)

- Settings' Chat section has an Auto Expand Work Trace switch, on by default: a turn's work trace opens the moment the turn starts, so the thinking and the calls are watched as they arrive; the steps inside still open one at a time, and turning it off keeps the row folded (4619dce)
- The row above the input box folds: closed, it is the context ring and the chat's preset, and an arrow on the preset opens the four chips behind it, pointing at them while folded, with the folded state remembered across launches (c5209c2)
- The composer states the chat's preset: its name while the live configuration matches one, Custom while it is the reader's own, and nothing on the free plan, where tapping it opens the preset list and a running reply leaves that list unresponsive with a line saying why (c5209c2)
- A backup is one file now, holding the chats, their photos at full resolution and the settings, and the restore screen says when it was taken, on which device, and what it holds before anything is replaced
- iCloud Backup is part of Pro: one encrypted file per device is written into your own iCloud Drive automatically, so deleting the app or moving to a new iPhone can get the chats back, and the screen says when it last ran and lists what is there to restore
- A backup is encrypted: by default the file is locked to your iCloud Keychain and opens on your own devices without a password, and a manual export can be protected by a password instead so it opens anywhere
- iCloud Backup has a Verify row: it reads every chat and photo back out of the file and checks each one against the checksum written with it, so a backup nobody has restored yet is still known to open on the day it is needed
- The full-screen image viewer has a download button that hands the untouched original to the system share sheet, so Save Image or Save to Files keeps the full-resolution photo instead of the 768px preview
- Session Statistics opens from the ring above the composer: the window first, split into system prompt, tool definitions and messages, the cache hit share beside the prompt's cached and uncached halves, output, model and tool time and their total, the first-token wait and tokens per second (af532e4)
- A reply that answered with only a tool call now records when its first token arrived, so the first-token average covers those steps instead of quietly measuring a smaller set (af532e4)
- The reply footer states the conversation's prompt and reply counts, the share of the prompt served from the cache, and how full the context window is against that model's own window, turning amber past 70% and red past 90%, printed once under the newest reply (40e5525)
- A model row now knows its real context window: the provider's model list is read when it states one, models.dev fills in the rest by provider or model name, 128K is assumed only when nobody knows, and the row shows it and it can be corrected per model (8e1a339)
- Settings' Preferences section holds what opening the app brings back: the conversation you were in, that conversation only if the app was closed for less than the window (four hours by default), or always a blank new chat, and a reply that arrived while you were away reopens it anyway (8e1a339)
- Compaction, a Pro feature, folds a conversation into one summary on demand, and everything after that cut is sent as it was written: a chat that filled the model's context keeps going instead of failing, and every original turn stays in the transcript
- Compaction also runs on its own, for Pro, once the prompt passes a size chosen in Settings -> Context: it is applied after an answer settles rather than in the middle of a turn, and each pass is one extra request billed to your key
- The transcript marks where the live summary begins, with how many turns it folded and how large that part was, and the summary itself opens on a tap
- A turn that stopped before it answered now draws a card in its place: one headline, one sentence, the provider's own words behind a tap, and a single button
- The card's button is chosen by what went wrong, so a dropped connection offers a retry, a throttled provider says to wait, and a conversation that outgrew the model offers to fold it and ask again
- Long-pressing one of your own prompts offers Retry under Copy, which asks the same words again and replaces the answer in place; it is offered on the newest prompt only, so one tap can never drop the turns behind it (96ee581)
- The conversation list can be filtered by Chat Preset: a chat is filed under the preset its first message ran under, so changing a parameter or editing the preset no longer moves it out of that bucket, a row can be moved by hand, and a deleted preset keeps a chip of its own (ac431a9)
- A built-in tool whose permission you refused stays switched off, and its row says the permission is off for the app with Open Settings beside it, instead of switching on and failing on its first call (620ecb2)
- Enable all asks for the permissions the list needs before it selects anything, and leaves out the tools you refused, so a switch that is on always means a tool that can run (620ecb2)
- Both place tools take "here" for where you are, which reads the same location permission the location tool does, and a destination given as a bare name is looked up near the trip's start rather than on the other side of the world (b80e7a5)
- Calendars and events now name the account they belong to, because this phone can hold several: two calendars called Work are iCloud's and Gmail's, not one ambiguous string (f70b8dc)
- A calendar read can be narrowed to one account, so "what is on my Gmail calendar this week" reads that calendar instead of everything and a guess (f70b8dc)
- A calendar read can name its window (today, tomorrow, week, month) instead of two dates, so the model stops doing date arithmetic it gets wrong (f70b8dc)
- Creating an event is idempotent and says what it overlaps: an identical event already there is reported rather than added twice, and a clash comes back with the events it clashes with (f70b8dc)
- A repeating event can only be removed one occurrence at a time unless "this and following" is asked for, so a series cannot go by accident (f70b8dc)
- A question is part of the conversation rather than a sheet over it: it sits under the step that asked it, the row of work opens itself while it waits, and an answer you have half filled in survives everything else the turn draws (f4217e8)
- A question can be answered by tapping one of the model's options, by typing your own words beside them, or by skipping it, and the card will not send until every question has one of those three (f4217e8)
- A skipped question reaches the model as skipped rather than as an empty answer, so it treats it as no preference instead of asking the same thing again (f4217e8)
- A question the app is no longer waiting on, because the turn was stopped or the thread was reopened after the app closed, reads as a record of what happened instead of a form that would do nothing (f4217e8)
- Adding a provider offers a key the app already holds under that name, and says whether it is on this iPhone or in the iCloud copy: one tap fills it in, so deleting a provider and adding it back no longer means finding the key again
- A preset carries the questions it opens with: they sit under the empty chat, tapping one types it into the composer rather than sending it, and the editor lists them so they can be added, edited or removed (c5209c2)
- The questions sit in a block three of them tall that scrolls on its own, with the fourth showing only its top edge: a preset with a dozen questions shows three, and the block is the same height whether a preset is picked or not (ff5cfd1)
- Settings under Developer opens a search workbench: pick an engine, type a keyword, and read its rows with the time taken and how much of the query the tool's gate would keep, with that engine's own parameters adjustable above the button (51af1a8)
- The panel behind a finished search puts the index's name beside the title, read back from the call's own result, so a search made before this version shows it too (894beb5)
- The row under a reply leads with who searched: the built-in index's own logo, or the initial of a search tool you added, then a dot, then the sites it read, so a turn that searched twice marks both and the page numbers keep the order the answer cites them in (66f7e02)
- Every page in that list wears the icon of the site it came from, so ten pages are read by shape before the titles are read at all (4639a8a)
- The sites stacked over that row wear their real icons now instead of a colour and an initial: the app carries the logo for Wikipedia, GitHub, Stack Overflow, Apple, MDN and a dozen more, and any other site is asked for its own icon, never a favicon service (4639a8a)
- Those stacked icons stand by how far the answer leaned on a site: pages of one host counted together, the site read most leads, then trust order, then the order the answer cites, and the leading icon is left whole rather than covered by its neighbour (de45a01)
- A site whose icon path answers with a page, or with a blank one-pixel spacer, no longer leaves an empty disc: the answer is dropped before it is drawn, and the site is asked where it keeps its icon, so NVIDIA and the HKUST site wear their own logos (4f93f59)
- The discs under a reply now get their icons from the same resolver the source panel uses, so a site that keeps its icon off /favicon.ico wears its real logo in both places instead of an initial in one (cee2637)
- Only the built-in Web Search puts an index mark before those discs now: a page found by a search server you added is still listed, with no engine credited above it (25c2f21)
- A conversation is named once, right after its first answer, and named again only when it has moved on and the reader comes back to it: the old pass ran a request on the session's own model after every single answer, so a thirty-turn chat paid for thirty of them (7c3a460)
- Naming a conversation is a short request now: the first message, the folded summary and the last three things the reader said, each capped, on a small output budget, and the reply is read only when those were too thin to name anything (7c3a460)
- A title is written without touching the time beside it in the history list, so a name that arrives late no longer moves the row it belongs to (7c3a460)
- A title is only fetched while the app is in front, and not until a visit has lasted a few seconds: opening the app, looking and leaving now costs nothing (7c3a460)
- Titles are fetched on the provider that answered the conversation, not on whichever model happens to be selected, and never with the chat's own sampling and output settings (7c3a460)

### Changed

- The onboarding cards on the blank page now float on the page's own raised surface: an accent-tinted disc behind each card's symbol like the header's, the step eyebrow stacked over its title, and the composer's own downward shadow, so the page reads as one floating stack (2a128bf)
- The blank chat page now shows the 3-day Pro trial on its own line above the heading for a reader whose Apple Account has not used it, and the Chat Preset card's button offers Pro instead of naming the trial, so the trial shows as the page opens rather than only inside a card about presets (5b64140)
- The card a built-in tool asks with now opens with one line that says which place the write is going to: the Calendar or Reminders app's own glyph in front of the question, which names the place as a proper noun, in the accent and red for a deletion
- The row of work keeps its typesetting out of the answer's way: the statement reads one tier above the steps it folds, the steps one tier above the thinking they open, and the whole row sits on the column the prose is set on (5f1e566)
- A "where am I" answer carries a Maps link of its own: the position becomes a source row that opens in Maps with the reader's own place pinned, the exit the places and travel-time tools already gave, and a coarse fix says so in the row (ad90a8f)
- The preset editor asks for an icon in seven groups named for what a preset is for: schedule and tasks, places and travel, web and research, writing and talk, code and tech, thinking and making, and one band for the rest, each heading read in all 21 languages the app speaks (30f25bd)
- A conversation is named only when the reader opens it or chats in it: a name it already carries is left alone unless the conversation has genuinely grown, and the history list no longer renews stale titles by itself (8f1203f)
- Naming no longer runs into a ceiling of six requests an hour: a conversation the reader opens and that is owed a name gets one, and the wait after a conversation falls quiet is ten minutes instead of fifteen
- A conversation owed a name is named as soon as the app is back in front: the owed name and its deadline survive the app being suspended or killed, so a reply that finished in the background is named on the next visit instead of waiting to be reopened (8247cca)
- Code blocks in a reply now follow the app's appearance: a soft white card in light mode, a near-black terminal surface in dark mode, and in both the language name and the copy button rest on a slim row above the code (ef7d0b3, f230225, ca8e108, ecfd6bb)
- Tables in a reply rest on a lighter set of rules: a single hairline between rows and one heavier line under the header, replacing the full grid and striped rows that read like a spreadsheet pasted into prose (32cbf9c)
- A chat starts at 16pt now: the Appearance slider's default moved from 16.5 to 16, its track's floor moved down so the Default mark sits at the middle, and the sizes around the answer stay proportional to the new default; a reader who already picked a size keeps it (727235f, 31b8624)
- Conversations are named after they fall quiet, not after the first answer: the row keeps its opening words until fifteen minutes of silence, then the title comes from the whole topic. The row being named pulses a small mark in the history list, and the wait is adjustable under Developer (2ec2e2a)
- The list of pages a reply cited and the Chat Preset list now open at half height, like the other panels from the composer's strip: the conversation stays in view behind them and they drag up to full when the whole list is wanted (b599104)
- The list of pages a reply read now waits under the turn's work while the model is still reading it, and steps aside when the answer starts writing: it leaves silently, with nothing for the growing text to push, and returns under the words once the answer is whole (97bd668)
- A tool round no longer waits out a pause or opens a new connection: the round after a tool answers now leaves on the connection the one before it already had, so a call that took two seconds to come back takes about one less to be read than it used to (d503d7c)
- The paywall's provider row still says Unlimited Providers and now carries a smaller line under it saying the Pro trial includes one, so the row no longer reads as what the trial gives
- The Pro trial adds providers the way the free plan does: one. A second one is offered the unlock instead of being saved, because a provider outlasts the trial that made it. Providers already on the iPhone, and the chats pinned to them, are untouched
- The free plan's one-time messages are called Starter instead of Trial, in the quota bar, the messages-left sentence and the rule under it, so the 30 messages a new reader gets no longer read as the 3-day Pro trial they are not
- The On Launch row carries no glyph in front of its name, so the setting reads as its own label beside the mode it holds
- The On Launch row moves from Settings' Preferences section to the Chat screen under General, beside the switches that shape a conversation, and Preferences holds Appearance and Language alone
- The page reader's two choices say Local only and Local, then Exa, and a page the phone read is labelled Local in the tool panel, so the setting names what happens to the page instead of naming the device
- Every built-in tool's row now says what the call gives back and where it stops: the page reader runs no JavaScript, cannot log in and refuses PDFs, List Calendars hands back the ids the other calendar tools take, and a write asks before anything is written (a5416cd)
- Web Search's row names the three key-less engines behind it and the order it asks them in, Exa then Bing then DuckDuckGo, so the row says how a search gets answered instead of only that no key is needed (a5416cd)
- Where You Are now says the position is as fresh as the phone's last fix instead of promising right now, which it could not keep when the fix was an hour old (a5416cd)
- The tool picker's copy for those rows is translated into every language the app ships, and the row may run to a third line where a translation is longer than the English (a5416cd)
- The Calendar and Reminders rows state their verbs on one line each, so neither leaves a second line that reads as if the sentence had been cut off (b42d11c)
- The source panel opens each row with the site's icon and its address, on top of the page title, with the citation number at the far end of that first line, so the page is named before its title and the number still matches the chip in the reply (31771eb)

- The 72-hour trial is also judged by the public servers' clock: a phone pinning its clock before the purchase's signed moment used to run the trial frozen; reaching the network now ends it, and the last reading stays on the device so a reinstall cannot erase it (e9ea84d)
- The Resume If Recent window starts at fifteen minutes instead of four: a quick trip to another app still continues the same conversation, anything longer starts clean, and the stepper still reaches from ten minutes up to a day (f0422f5)
- Mark Sources is on by default: a reply that leaned on a web page shows its marks without the Settings switch being found first, and a reader who does not want them still turns it off in one tap (f1880db)
- A preset's opening questions read at the page's text colour in regular type, one step under the cards' names, on bars that stop where their sentence stops and carry no mark in front: three whole bars still fit under the cards without moving the page
- The plan badge closes the name's line on the membership row, with the countdown under it as a clock rather than a sentence, so a trial's badge no longer squeezes the title and a free plan's quota bars keep their width (cfed530)
- The offer's price card is tinted with the accent instead of the system grey, so the card reads as part of the page rather than as a field the price was typed into (cfed530)
- The offer wears the reader's own accent colour instead of a palette of its own: the price, the terms' ticks, the trial pill and the plan badge all follow Appearance, the crown included, and orange goes back to meaning what it means on every other screen, a warning (cfed530)
- The membership row draws all three plans as one badge: the same capsule, type and icon slot for Free, the trial and Pro, grey when nothing is unlocked, the accent for a trial and the same accent filled for the purchase, instead of three unrelated objects that happened to share a row (cfed530)
- A running trial counts down to the second on that row, in the reader's own units, instead of rounding to days and then hours (cfed530)
- A free trial is its own state on the membership row: an hourglass badge and the days left instead of the gold Pro badge, and the row keeps the offer one tap away so the trial can be turned into the permanent unlock (cfed530)
- A trial that is running keeps a way to buy: the membership row in Settings says how many days are left and opens the offer, where before it went unresponsive the moment the trial started (cfed530)
- The offer's price and its three terms are one card: the number large at the top and the terms in small type under a divider, so what it costs and what it includes are read as one thing (cfed530)
- The composer's + panel keeps Compact on the free plan, named Compact and wearing the same Pro pill as every other locked row: the tap opens the offer at Context Compaction (fb7c7e7)
- The offer lists its twelve features as one row each, a check mark in front of the name and its own sentence under it, every row tappable and ringed when it is the one that was tapped; the price and buttons stay docked at the bottom while the list scrolls (3ed976e)
- The trial's badge says Pro Trial instead of Free Trial: the app is free, so the badge names what is being tried rather than that the trial costs nothing, and the countdown to the trial's end sits under the badge on the membership row (cfed530)
- The paywall no longer shows an hours-left pill while the trial is running: the countdown lives on the membership row in Settings, and the offer page carries the offer (cfed530)
- The price card carries a standing Limited Time Offer pill above the number, in the same pill language as the trial's, so the campaign reads as the offer it is (cfed530)
- The trial's button says Start 3-Day Pro Trial instead of Start 3-Day Free Trial, naming the trial the same way the badge and the reminder cards do (cfed530)
- The Settings row that opens the keys screen is called Keys, the name of the page behind it, instead of Key Sync (db5d7b9)
- The From iCloud row carries no Pro badge on any plan: writing a backup is what Pro buys, but getting a backup that already exists back is the reader's own data (db5d7b9)
- A purchased Pro says so on the membership row: "All features unlocked" under the name fills the slot the quota bars and the countdown hold, and the row itself stays a plain report: no offer, nothing to tap (cfed530)
- The purchased Pro's badge closes the name's line beside BayesChat instead of sitting at the row's end, so the row reads as one statement about the product (cfed530)
- The offer describes Chat Preset in the website's own words: prompt, model, parameter, tool and memory saved as reusable presets, switched with one tap (fb7c7e7)
- The offer names where its two iCloud features sync: the Key Sync row is iCloud Keychain Sync and the Backup & Restore row is iCloud Backup & Restore, so neither reads as a server the app runs (fb7c7e7)
- The Built-in Tools row lists what is in it (Web Search, Fetch Page, Calendar, Reminders, Location and more) instead of one line about running tools itself (fb7c7e7)
- The row above the input box carries a Preset chip with the Pro pill on the free plan, and stays open with no arrow: the chip names the feature the row would hold and opens the offer, where Custom named a state only a reader with presets can be in (b1582c9)
- The tool picker opens on the free plan, so its two sections can be seen: a banner says tools are Pro, and switching one on, opening a family or managing servers opens the offer with that section ringed (b1582c9)
- Key Sync's row carries the Pro pill beside its name, so the list says which rows are paid before they are opened, and the row still opens on every plan because the page is the only place a stored key can be seen or deleted (067b904)
- Settings' keys row is named Key Sync instead of Keys: the old label named what the page holds rather than what it is for, and the same name already labels the feature in the offer (b1582c9)
- From iCloud carries the Pro pill like the row above it, and still opens on every plan, because a backup already written is the reader's own data (b1582c9)
- Tools opens on every plan: the page holds how tools behave, not the tools, and the composer still asks for Pro before its picker opens (b1582c9)
- Every Settings row that carries the Pro pill puts it in the same place: the rows that open a page were drawing it a few points left of the rows that open the offer (b1582c9)
- The offer sits above the buttons on the sheet's own colour, with nothing drawn around it: the trial's state as a pill, the price in 30 points, its terms one line under it, and Restore as quiet grey text instead of a third full-width action (c14273e)
- The Font Size row is one scale with one name: Small, Medium and Large are gone, a half-point drag runs from 12 to 21 and a single Default mark sits in the middle, exactly where a chat starts (16.5), so the row names the size it is on and no stored size has to move (e01ae09)
- The chat's text stands in from a phone's edge: the prose keeps a 16pt margin on each side instead of 12, so a line no longer runs almost the full width of the screen, and the prose, the composer card and the header's buttons start on one line (28baa7c)
- A reply is set in the platform's black at a weight of 350, between Light and Regular, where it was the interface's near-black at Regular: the page reads as words rather than as a slab next to the labels around it, and headings and bold keep the body's ink with weight carrying them (ed962a0)
- A compacted conversation's summary reads like a step's copy rather than a smaller answer: two points under the reply in the secondary grey, the same tier the thinking keeps (3576dc5)
- A chat starts at 16.5pt rather than 16: half a step past the slider's Medium mark, because 16 read a notch small next to the same prose in other apps, and a size already chosen is left exactly as it was (3576dc5)
- The work a turn did reads as material behind the answer rather than a smaller copy of it: the thinking and a tool's result sit two points under the reply in the secondary grey, and a bold run inside them is weight rather than a jump back to the answer's ink (3576dc5)
- The input box is wider than the column it sits under: its card stands 8pt from a phone's edge where the prose is set 16pt in, and the card takes the difference back as its own padding, so the line typed into it starts and wraps exactly where the answer above it does (34e621f)
- The backup screens read as one set: every fact is a label and a right-aligned value, every warning is the same orange triangle, every progress card is a bar with the percentage it has reached, and the export no longer claims a text editor can read the photos inside an unencrypted archive
- A calendar write asks with three answers now: proceed, don't, or say what is wrong in the field on the card and have the model try again with your correction, so a wrong hour takes one sentence instead of a refusal and a second message (9a82bab)
- The card's buttons name the event rather than the sheet: Proceed, and Don't add or Don't delete. Allow is the wording of a permission that lasts, and Cancel in a sheet reads as closing it and coming back later (9a82bab)
- The card's field has no send button of its own: words typed there leave through Proceed, or through the keyboard's send key, and they reach the model as the correction instead of approving the line they correct
- The confirmation card is as tall as its own content and stays that way while the field is focused: the sheet no longer takes a full-height detent when the keyboard appears, so its two buttons sit just above the keys, and the padding under them tightens while typing
- Tapping anywhere on the confirmation card that is not the field or one of its answers puts the keyboard away, where before the keys stayed up until the card was answered
- The card states its facts instead of printing three lines of the same grey: the hours, the calendar and account, the alert and the repeat rule each arrive with a glyph and a small label, so the wrong one is found by looking rather than by reading all three and holding them in mind
- An edit's card reads as a movement: the value the event has now is struck through beside the value it would take, which is set in the accent, instead of one line with an arrow buried in the middle of it
- The card's refusal follows the write: changing an event is refused with "Don't change", where adding and deleting already said what they refused
- The field says what typing in it does, in a line under it, so the correction path is not left to be guessed from the placeholder
- The Confirm Changes screen names what it covers before it offers the three modes, Calendars and Reminders, and the row in Settings wears a neutral shield instead of a calendar so it no longer reads as the calendar's own switch

- A failed tool call is retried only when the request failed rather than the call: throttling, a 5xx and a dropped connection are tried again, while a bad argument, an unknown calendar, a missing event or a write you refused go straight back to the model with the reason (8bcfce8)

- The calendar tools name their three identifiers instead of saying "id": `event_id`, `calendar_id` and `account_id`, in both directions, so an event's id, its calendar's id and its account's id are never the same word (41986c4)
- A calendar can be named with `calendar_title` when the user said its name and `calendar_id` when you have one, instead of one argument that took either (41986c4)

- The calendar tools answer with less, so there is less to misread: one id per event instead of two, no "recurring" flag beside the rule that already says it, no second time zone, and one flag where two said the same thing (9b178d8)
- A repeat rule's end without a repeat rule is now an error instead of being ignored, and a span comes back in the same word it went in (9b178d8)

- The three waiting dots fade out while a thought or a call is on screen, and the line they sit in keeps its height: the wait keeps its 28px, so the row under the reply never moves (9019b66)
- Calendar and Location ask for their permission when you switch the tool on rather than when the model first calls it, so the system dialog appears while you are reading what that tool does, and a running turn never stops on an alert (620ecb2)
- A calendar named in a tool call is matched by id first, and a title that matches more than one calendar is refused with the list of matches instead of quietly using the first (f70b8dc)
- The calendar tools are named for what they do rather than what they are: List Calendars, List Events, Create Event, Delete Event (b1a2e6a)
- An edit touches only the fields it names: a new time keeps the title, the place and the reminders, and a call that would change nothing is neither written nor asked about (416585f)
- Reminders are listed with each event and replaced wholesale when they are changed, so adding one cannot silently drop the others (416585f)
- Changing one instance of a repeating event splits it off and the result says the id changed, so the next edit is about the right event (416585f)

- The dot in front of a turn's work row is gone: it stopped changing with the turn, running or stopped, so all it did was set the row's words ten points off the column the reply is written on (7b2e043)
- The dot that leads a turn's work row stays at full accent once the turn stops, where it dimmed to a little over half and made a finished row read as disabled (4b05439)
- The row under a reply keeps its place for the whole wait: the dots that say the model is being asked hold their line while a step is out and only go still, where they used to leave and come back, so the list of pages stopped riding up and down by 28 points (e51e5c6)
- The button that jumps to the bottom of a conversation is a 40-point disc instead of 48 and sits 14 points above the composer instead of 44, so it stops covering the last lines of a reply (aa2635f)
- That button also appears the moment the transcript is scrolled and fades out a second and a half after the movement stops, so a screen the reader leaves alone is left to the words (aa2635f)
- A step's line stays where it is when the turn stops: the row's ten-pixel bead slot was applied to every header inside it, so the steps sat that far right while the turn ran and snapped back the moment it said Worked (e72bbbd)
- A step's mark is grey until its work is done and takes the accent when it reports, with one small pulse at that instant, so a turn fills in behind the newest step instead of every mark looking finished from the start (e72bbbd)
- The work row counts the tools a turn called beside the thoughts it had, instead of one figure that was those two added together and counted the thinking twice (c49f0a1)
- The reply's line and the statistics panel call the model requests they count requests, where one said rounds and the other steps for the same figure (c49f0a1)
- The line a turn's steps hang off comes within a pixel of every glyph on both sides, a call's hammer included, whose diagonal leaves the rule's column early and so used to leave a gap under it (632d9db)
- The thinking step in a turn's work wears the reasoning pill's own glyph, a head with a brain at the same weight, instead of a four-pointed sparkle, so the composer and the transcript name one thing with one shape (b89d62a)
- The line a turn's steps hang off runs up to each glyph and stops on its edge, instead of threading through the icons or breaking short of them, and a tool step's glyph now sits on the same row as a thought's (b89d62a)
- A tool call's panel sets its arguments and its result on the card instead of in a code well inside it: one surface under the sheet's canvas, where a block had three backgrounds stacked for one body of text (af8a8da)
- The line a turn's work hangs off is drawn in the accent, and each step's glyph joins it as that step finishes, so the sequence of thoughts and calls fills in with the theme's colour instead of being a third grey (af8a8da)
- Session Statistics opens half height like every other panel on the composer's strip and drags up to full when the totals need the room, instead of taking the whole screen for three cards (4c46fc5)
- A tool call's result that was written to be read is drawn as prose, with its headings, lists, links and code in the theme's own type, instead of the markdown syntax it arrived in; JSON, logs, file listings and stack traces stay the monospaced dump they are (e72bbbd)
- A tool call's panel is the statistics panel's design: the same header with Done to close, the same cards with an icon, a name and a hairline, on the same canvas and tinted with the accent, and its copy controls are glyphs with the block they copy left to the spoken label (4c46fc5)
- The work row says Working until the turn stops, and counts the seconds while it works: Working for 12s, or 1m 30s past a minute, on the turn's own clock, which starts with its first request and runs through tool calls and the waits between rounds, so it never changes tense mid-turn and never freezes
- Waiting for the model is three breathing dots under the work row at the end of a turn's column: the gap between a finished tool call and the next round's first token says something is happening instead of leaving a clock to count on its own, and the dots leave the moment that token arrives (7ba0f26)
- A step's line keeps its words while it runs: the mark beside it breathes while that call is out, on the row's own beat, and the call's own time lands beside it when it answers (c49f0a1)
- A step that has just finished gives one small pulse on its mark, which is how a line in a screen of forty says it landed (e72bbbd)
- The step that is running right now carries a band of light sweeping across its own line, so a call that is out and a thought being written are placed by the eye instead of by the clock (4619dce)
- The work row leads with a small dot in a ten-pixel slot, in every state and folded or opened alike: it breathes at full strength while the turn runs, then holds still and dims once the turn has stopped, so nothing about the row appears, leaves or moves from the first second to the last (e72bbbd)
- The finished row states the whole turn's span rather than the time it spent thinking, so a turn that spent a minute inside a tool reads as a minute and a half rather than the twenty seconds its steps reported, and the figure never drops when the clock stops
- The figures under a reply are one block in one quieter colour, time, speed, tokens, wait, rounds, tool time and the clock, set apart from the preset, model and prompt by a gap and by that identity's larger size, instead of changing ink halfway through the numbers (c7eabb2)
- The compaction rule reads as a divider instead of a card header: the label says only Compacted, or Compacting while it runs, with no glyph in front, the whole band of words, hairlines and air is the control instead of the chevron alone, and the summary opens underneath in a card of its own
- The compaction card spins and counts the seconds while it runs, so a pass that takes a while reads as working rather than as a rule that appeared
- The compaction rule is a bigger target than its label: the band stands taller and the row reaches ten points past the column at each end while its hairlines stay aligned with the prose, so a tap beside the end of a line or in the air around it opens the summary too
- The context figure above the composer drops when a pass finishes: the panel keeps the system prompt and tool schemas at their measured size and shows the conversation as the summary it became, so a 21K prompt folded into a 923-token summary reads 13.9K rather than the 20.6K left before
- The compaction rule prints what the fold was worth, the prompt size before the cut and after it, so a reader sees 123K turning into 22K without opening the summary; a pass recorded before the second figure existed keeps the single number it has
- Opening or closing a compacted summary holds the rule still: the corrected scroll is re-asserted for a few frames, because the scrollable range lands a frame after the page grows and the first write was clamped away
- The composer's + menu calls compaction Compact, next to a compress arrow
- The composer's Compact entry no longer disappears after a pass: it stays in the + menu and greys out, with a line saying there is nothing new to fold yet, which is all a pass leaves behind until the next answer
- The compaction card sits where the fold happened, directly after the turn that pass folded through, rather than below the newest message where it drifted to the bottom of the transcript; a conversation compacted twice keeps a card at each cut
- A pass now folds everything that has happened up to the moment it runs, instead of stopping short of a fixed number of trailing turns: one finished exchange could not be compacted at all, and with a question pending the cut fell before the previous one and folded its answer away from it
- The conversation's figures move to a small ring with the window's fill written beside it at the leading edge of the composer's settings strip, scrolling with the pills instead of holding still beside them; a tap opens the totals, timing and window, so the transcript no longer repeats them
- The footer under a reply is one figure for the whole conversation instead of one per reply, because a tool round made a single answer look like several and buried the total the reader wanted (40e5525)
- The footer's prompt count is the whole prompt, cache included; on Claude it used to show only the part not served from cache, so a cached conversation read as a fraction of what it sent, and an older conversation shows its raw count with no cache share instead of a wrong ratio (40e5525)
- Reply speed counts only the time the model spent streaming, so waiting for the first token no longer makes a fast model read as a slow one (40e5525)
- The models list states a context window as plain secondary text (`262K context`, `~` when the number is a guess) instead of an arrow glyph in front of a number, so it reads as detail about the model rather than as a tag (8e1a339)
- Settings -> Advanced -> Reasoning Support is now Model Catalog, and the screen opens with a block saying what the catalogue is read for: reasoning controls, context window and reply limit (8e1a339)
- Requests to OpenRouter now name the app, so its usage appears on OpenRouter's public app rankings and model pages; no key, prompt or reply is involved, and the headers can be overridden in Custom Headers (a3451a4)
- Replies reveal at a calmer pace and the newest characters fade in instead of snapping into place, with a short pause after a full stop or a comma, and the pauses give way to a steady flow as soon as the model is writing faster than the page can follow (8e1a339)
- A long answer keeps the same rhythm while it streams: the characters that have finished fading stop being drawn one by one, so the page does not get slower the longer the reply grows (8e1a339)
- The summary of a compacted conversation is sent as its own block in front of your prompt, so compacting again no longer throws the cached prompt away with it
- A failed reply no longer writes its error into the answer's text: the reason is a state of the turn, so it is no longer copied with the answer, exported with it, or replayed to the next model as something the assistant said
- A request the provider never answered hands its free message back, so a flaky connection costs time instead of one of the day's messages
- The reply rate in the statistics panel states its unit, the way the figure under the reply draws it (b072c63)
- The running Compacting row draws its spinner after the title, so the words are read first (0d9d2f1)
- A reply's work is one line from its first step to its last: it reads Working while the turn runs and Worked for 2.3s once it stops, and opens to the steps themselves instead of costing a card per step
- A turn that only thought reads as that same line rather than as a lone Reasoning card, because thinking is one kind of step and not a kind of turn; the line starts flush with the prose, since a work row with no icon has nothing to indent past, and its steps keep their icons underneath
- Two rows of work that ended up side by side are one row: an empty body shell between two steps is not prose, so a turn no longer reads Worked for 4s and then Worked for 6s as if it had worked twice
- A reply's work row counts how many times the model stopped to think beside its step count, as in 2 thoughts and 5 steps: the thinking is stated from one up, so a turn that thinks once and then runs three tools reads 1 thought and 4 steps, while the step count still waits for a second step
- Opening a long stretch of work lists its steps one line each and opens one of them on a tap, so a turn with dozens of rounds is a screen or two the page scrolls as usual, instead of a box that scrolled on its own inside the conversation
- The work row draws no arrow at its end: the line itself is the control, and the row is one quiet line of text rather than a card with a glyph
- The work row is set in the two tiers the figures under a reply already use: its statement a size and an ink up from the counts, the counts as one phrase beside it, and the row starting on the footer's own column
- Settings no longer offers Collapse Thinking or Collapse Tool Calls: a reply's work is one row now, closed by default and opened by a tap, so those two switches no longer changed anything the reader could see
- A duration past a minute is stated in minutes, so a long turn reads Worked for 1m 28s instead of Worked for 88.4s, and a whole minute drops the zero seconds
- Folded work is not drawn at all: a reasoning step inside a closed row skips its per-frame render instead of building markdown and a span per character under a hidden body, and it is painted once, in full, when the row is opened
- The answer no longer waits for thinking nobody is reading: a folded reasoning step catches up instantly instead of draining at the reveal pace ahead of the prose, so the first line of the reply lands as soon as the model starts writing
- A folded work row costs the page nothing per delta: a tool card's body is not built while it cannot be read, arguments that stream in while it is closed are handed over five times a second instead of once per delta, and the card is filled in by the first patch after it is opened
- A reply that is still working shows one row too, not one per round: it states the time it has worked and the steps taken so far, in the same line a stopped row wears, so settling moves the verb and the tenths and nothing else
- A turn's work is one row however many rounds it took: every round's steps move into the row that begins with its first step, so a reply that narrated while it worked no longer reads Worked for 12.1s, a sentence, then Worked with no time at all, and the row counts the whole turn
- A reply moves at the model's own speed: the page reads how fast the text is arriving and opens the pen to match it, so what is on screen trails the stream by a few dozen milliseconds and the last words land as the model stops, instead of a queue draining behind it for seconds
- The pause after punctuation is kept only while the page is waiting for the next token, so a steady rhythm survives on a slow model and costs nothing on a fast one
- A closed row of work keeps only its lines: nothing inside a step is built behind it, so its markdown, its code and its pretty-printed arguments and results wait, and each step's body is built once, on the tap that opens it or with the row when it opens over a step you had already opened
- A step of work is titled with the call itself, the server and tool that ran plus the arguments it was given, two at most and each value cut to what a line can hold; the server is left out when the tool's own name already carries it, and an opened card still states the full id above the payload
- A tool call opens a panel instead of growing inside the reply: the arguments, the result, how large it was and what was cut from it are read at full width in a sheet, so an answer no longer gets pushed down by a JSON body
- A step's line carries only the call itself: a tool step has no clock any more, a thought keeps its own time right after its name, and the status glyph appears only when the call failed
- A turn's steps hang off one spine down the icons, with no card drawn around them, so the work reads as a sequence rather than as a box inside the answer
- A trip whose place name exists in more than one city comes back as the candidates and a question instead of a route starting from whichever match was found first, and a name with several branches in one city still routes to the nearest one (1e5ab5f)
- The built-in tools are named for the action rather than the noun: Location, Places and Travel Time became Get Current Location, Search Places and Get Travel Time, and Read Page became Fetch Page (1e5ab5f)
- A built-in tool that is its own row carries an icon in the theme's accent colour, drawn the way a Settings row draws one, and so does a family's row on the panel, while a family's own screen stays a list of method names (1e5ab5f)
- The tool picker's Add and Manage actions became one small control on the MCP Servers heading, a plus while no server has been added and Manage once one has, which opens the servers screen the plus already lives on, and its two sections now say Built-in Tools and MCP Servers (1e5ab5f)
- A server's own tool list now reads like a built-in family's: the same face and size for the tool's name over one line of description, with the server's address in the footer (1e5ab5f)
- A family that is partly switched on no longer shows a switch in the off position: it shows a small button carrying how many of its tools are on, which opens the family's own screen, and an MCP server with some of its tools on reads the same way (1e5ab5f)
- A built-in tool's row states the name the model calls beside its line, except where the label already says it, and a family's own screen lists its tools by that name alone, the way an MCP server lists its own (1e5ab5f)
- Every row in the tool picker that opens onto a list carries a chevron, so which rows lead anywhere is read off the row itself, while a row whose single method is the row itself stays a plain switch, and the number of methods a family holds is no longer printed beside its name
- The MCP screen's tool count sits at the row's trailing edge, so the pill is one column down the list instead of sliding to wherever each server's address ends, and an address too long for the row is cut in the middle rather than wrapped onto a second line
- The tool picker's MCP action is plain tinted Manage text rather than a capsule: the capsule read as a status chip on the heading, while the accent alone already separates the action from the heading's grey, and Manage is the word the other pickers use for the same screen
- Every panel the composer's strip opens is drawn on the app's own canvas at every height and keeps a solid boundary under its bars, so a switch no longer changed brightness when the half-height sheet was dragged up to full or when a row scrolled past the header
- The title strip of those panels is the panel's own canvas as well, because a bar left to the system drew its own fill and put a band of a second colour above the rows it belongs to
- The confirm-before-writing setting now covers reminders as well as calendar events, and both the setting and its footer say so instead of naming the calendar alone (ad9e595)
- The card a write asks with says where the write goes, so a reminder is offered as "Add to reminders?" instead of "Add to calendar?" (566113a)
- A write no longer takes the first calendar or list it saw: when the phone has several and the user named none, the model is told to ask which one, and both listings say their rows are what to offer rather than a menu to pick from (566113a)
- Settings' On Launch row states the mode it holds and opens a screen that lists all three with a line each, the way Confirm Changes works: the menu it replaced could only show three short names, and the Resume Window moved in beside the mode it belongs to
- Restore asks whether to merge or to replace, and commits the whole file in one save: a failure halfway through now leaves the conversation list exactly as it was instead of half restored
- The first-run card says only what is still missing, one step at a time: an API key with the button that opens the provider list, then a model with the button that opens the model list, instead of five pages whose last three ended by telling the reader they could skip them
- Saving a provider from that card goes on to the model list, so the key just fetched no longer lands the reader back on the same empty screen asking for the same thing
- Sending before a model is chosen opens the model list instead of a line under the composer that named the problem and left the draft where it was
- The empty state above the card no longer offers a chat preset or a model to a reader who has neither, and the card's close button takes its whole corner instead of a 24-point disc
- The iCloud key switch decides what this iPhone uploads, not what it can read: turning it off stops new uploads and asks whether the shared copy should also be removed, so a key is never taken away from another device by a switch that reads like a local setting
- A key is read from this iPhone first and from the iCloud copy only when this iPhone has none, so a saved key can no longer be answered by whichever copy the sync happened to deliver
- Saving a key updates the stored one instead of deleting it and writing a new one, and deleting a provider keeps this iPhone's key: keys belong to the phone, so a provider added back finds its key again
- Settings gains a Keys screen listing every stored provider key and MCP token with where each copy lives (this iPhone, iCloud, or both) and whether anything still uses it: it is also the only place a key is deleted, so a switched-off sync switch can no longer strand a key no screen could reach
- A key on that screen reads as its last four characters and can be shown or copied after Face ID or the passcode: the revealed value stays on screen only while its sheet is open, and a copied one expires from the clipboard after a minute
- Settings draws its row icons at one size: Memory's brain, Chat's two bubbles, Tools' hammer, Keys' key, Appearance's palette and Model Catalog's books each covered more than the rows beside them, and they are drawn a step smaller now so the column reads even (ddea1ea)
- Backup & Restore wears the drive with a clock in Settings instead of an archive box, the mark Time Machine uses on a Mac, so the row reads as a copy taken at a point in time rather than as a mailbox's Archive action (ddea1ea)
- Backup & Restore says which way the copy goes: the backup rows are a page with an up arrow out and a cloud with an up arrow, the restore rows are the same two shapes with the arrow down, where writing a backup used to point down and restoring from a file was a blank page (ddea1ea)
- The free plan can see the presets it cannot use: the cards and the preset list are drawn on every plan, each card wears the Pro pill, and a tap opens the offer (c5209c2)
- The empty preset list offers the way in that fits the plan: Create Preset on Pro, and on the free plan the trial by name while this Apple Account still has one, or the offer's plain unlock once it does not (c5209c2)
- Chat presets are called presets in the button, the errors and the editor, where they borrowed the name of the prompt template, which is a different thing (c5209c2)
- The tools panel carries Disable all beside Enable all instead of one button that renamed itself once everything was on, so a reader who wants nothing on can say so without turning everything on first (ff5cfd1)
- The offer's price is written on the button it belongs to: the trial row states the zero the App Store charges to start it, the unlock row states what the purchase costs, and the limited-time tag sits under that number, not one price in a card above two buttons that named neither (85d3ee5)
- The trial's price in the button that starts it is a plain 0 instead of 0.00, because two decimal places on nothing read like a number that failed to load (85d3ee5)
- Pro's purchase button says Permanently Unlock Pro in the offer, the free-limit alert and the trial reminder card, because Pro is bought once and the button that charges for it now says the purchase lasts (85d3ee5)
- Every feature in the offer is drawn with its own symbol again, the bubble and the brain and the wrench the rest of the app uses, because a column of check marks said only that each row was included (85d3ee5)
- The empty page holds its position: picking or dropping a preset no longer slides the header, the guide and the cards, because the block under them is the same height either way (ff5cfd1)
- A reply's work is drawn where it happened instead of being gathered into one line: a call, a sentence and then another call now read call, sentence, call, and each stretch has its own row, its own clock and its own counts
- The waiting dots are the wait for the model alone: they breathe from a request going out until its first token, then fade in place without giving back their 28 points, so the list under the reply never jumps when the wait ends
- A folded work row names the tool call or thought it is running in its own line, where before a turn inside one long call looked stopped once its list was closed

- A streamed answer is uncovered line by line instead of arriving whole: the newest line's bottom edge is held back a moment while its top leads, so text reads as flowing in rather than jumping, and a frame shows fewer characters landing at once (fbee8e3)
- The line-by-line uncover keeps its own clock: a model that pauses between tokens no longer leaves the newest line half-hidden mid-word and then drops the rest of it in one frame (87ef529)
- Every line is uncovered the same way, including the first line of a paragraph that starts after a block commits, which used to appear whole in a single frame (87ef529)
- A display math block is typeset once instead of being painted as source text first: its $$ recipe no longer shows in the paragraph for a few frames before the formula takes its place (87ef529)
- A streamed answer never stops moving: the beat at a punctuation mark slows the uncover to a third instead of stopping it, so the newest line keeps arriving while the model thinks rather than standing still and then giving the whole pause back in one burst (59eb71d)
- No frame uncovers more than half again what the frame before it did, so a chunk that arrives whole is caught up over a few accelerating frames instead of landing as a block of text at once (59eb71d)
- The page no longer grows for a single frame and snaps back on the next when a paragraph is committed: the newest line's held-back edge is measured in the same frame the block leaves it, which takes away the whole-screen jump a reader parked at the bottom saw (59eb71d)
- The jump-to-bottom button rises into place while the reader is still scrolling instead of appearing only after the finger lifts, settles with a spring rather than a bare fade, and rides the jump it starts out of the way instead of vanishing on the tap (ba09cec)
- The statistics panel and a turn's row of work now state the same four figures in the same words: the row prints the turn's thoughts and tools, the panel adds up turns, requests, thoughts and tools over the conversation, and the second figure is called tools instead of calls (9746b57)
- Bing asks for its results page in the language the app is drawn in, and Chinese asks for English: the Chinese page answered a keyword query with the dictionary entry for its first character, three runs out of three, while the English page returned the right pages in Chinese (51af1a8)
- Fetch Page reads on this device first and hands the address to Exa only for a page it cannot open, and it starts on sending nothing: a page that needs a browser says so and names the setting that would read it (6e35ea3)
- Settings' Tools screen opens on the built-in tools, where the two web rows are, instead of on the retry count (6e35ea3)
- The web tool screens say this device rather than this phone, so an iPad is given the same promise as an iPhone (6e35ea3)
- Token figures keep one decimal at every size above a thousand, so a fold states 29.4K to 5.4K instead of rounding to 29K to 5K, the same shape the status strip above the composer already used (678b589)
- A share of the context window below one percent keeps a decimal: 4.7K of a 1M window read 0% with an empty ring, which says empty rather than small, and now reads 0.5% with the ring filled from the real fraction (678b589)
- The cache hit is stated to a tenth of a percent, because it sits directly under the two counts it is made of: 103.9K of 216.9K is 47.9%, and 48% was the one figure in that block a reader could not add up (678b589)
- The discs under a reply are the sites the answer read, not the hosts their pages sat on: a page belongs to the domain its owner registered, so four hosts of one university are one disc and the Chinese and English Wikipedia are one (fcf3cbf)
- A site's icon is fetched once and then read from this iPhone: the app used to ask the site again every time a reply was drawn, and every row of the sources panel asked separately, so opening one conversation could mean dozens of requests for icons it already had (a183a91)
- When two sites were cited equally often, which one stands first is now a stated order: a company's own page or a filing, then a reference work or a wire service, then a place people write (fcf3cbf)
- A tool call's line states the call and nothing else: how long it took is the figure in the panel behind it, where it sits beside the engine and the attempts, instead of being printed in both places (5c4a58b)
- The disc in front of an engine's name is now the size of the discs that follow it, and round: the mark sat in a box inset by a point and a half, so every caller's logo was four fifths of the pages it found, and one that is its own colour filled that box as a square (d13a544)
- Every bundled engine logo fills the same share of its file, trimmed and padded rather than resampled: Bing and Firecrawl were drawn at two thirds of the disc while DuckDuckGo filled it (d13a544)
- The settings rows draw the engine's logo in a circle too, instead of a rounded square, so the same engine is not two shapes in two screens (d13a544)
- A finished answer stops keeping the system's task card open: the title and the memory pass that follow it used to hold the card alive, so every reply carried a card that still read Finishing after the answer was on screen (7c3a460)
- A title that cannot be read back never becomes text: a reply that was cut off mid-sentence could leave the word it started with in the title bar, and such a pass now counts as a failure and is tried again on a later visit (7c3a460)
- A conversation whose name came out unusable is named again instead of keeping it for good (7c3a460)
- The system's task card is asked for when the app is left, not when a message is sent: the request used to go out at send, and the alert iOS raises for it rang on every message, over a conversation the reader was watching (36a2317)
- A backgrounded answer keeps its cover again: the hook that submitted the job stopped being called, so no job was ever requested and the run fell back to the plain thirty-second window with nothing on the Lock Screen (36a2317)

### Fixed

- The Pro paywall now keeps the permanent unlock button tappable even when the first price load fails, retries a failed price load once, and hides the trial button until the account's entitlements are settled, so a paying reader is not blocked from buying (96438d7)
- A refunded trial now ends at once and cannot start again; a refund or account switch is re-checked when the app returns to the front; Restore Purchase also brings a trial back; and a Pro owner no longer sees the trial button or gets a trial-ended notice (56bdc6d)
- Test settings left behind by a development build no longer reach the shipping app: the shortened title cooldown is ignored, a half-finished first-run replay is cleared at launch, and the tool debug logs compile only for development (7c646eb)
- The onboarding model picker now opens at once on iOS 17.5 instead of freezing: the panel closes through a closure handed to it by the page that opens it, and the setup guide opens it from the blank page's hosted view instead of the chat root (f89b908)
- A conversation is named on two rules instead of a pile: one already named needs five more reader turns, one never named needs its cooldown to have passed, and opening it only queues it, so a chat opened right after its first answer waits out the same cooldown (3235fa7)
- Every onboarding step is now marked and stored the moment its own action finishes, and a launch reads the marks off what the install already contains, so an account that has been chatting for weeks is no longer offered the "Send a Message" card the way a fresh install is (d74e8bb)
- The setup guide and the "Send a Message" card no longer come back after they were done: the record of the step outlives a launch that cannot resolve a model, and a restored conversation no longer retires the card for a reader who never saw it (d74e8bb)
- A model picked on the blank page is now remembered by the tap itself: the picker writes the blank page's default at the moment of the choice instead of waiting on a change notification whose timing could swallow it, so a relaunch landing on a blank page no longer returns nothing selected (ac58605)
- The card a question arrives on now carries its form as soon as the questions can be read, instead of waiting for the app to park the call: the model no longer sits on a card with nothing to answer, and the row of work around it opens in the same step (7df91c8)
- A question's own words reach the page as the model writes them rather than on a 200ms beat, so the form appears while it is being asked instead of after (7df91c8)
- A question card that never comes back from the app is handed back to the reader instead of staying dimmed and unclickable for the rest of the turn, and Stop closes every question that is waiting rather than the one the loop happened to reach (7df91c8)
- Two conversations that fall quiet before the reader returns are both named on his next visit: the waiting names are kept as a queue now rather than one slot, so the newer chat no longer replaces the older one and leaves it unnamed until he opens it
- A reply that died mid tool-run keeps its way back: reopening the conversation no longer folds the stopped round away with its Continue button, and pressing the button takes it off the row instead of leaving it there (6866eb4)
- The three dots that wait for an answer start on the same column as the words below them and the row of work above, instead of two pixels left of both (5117907)
- The row of pages behind a reply now stays when the answer finishes: the check for "still being typed" ran before the finished mark was set, so the row was removed at the end of every streamed reply and only came back when the chat was reopened (0280fef)
- The What's New card now shows for the current release: it was registered under a two-part version while the app reports a three-part one, so the lookup missed, and release builds never showed it while the label read 2.0 where the store says 2.0.0 (d98ff01)
- The share sheet now appears after batch HTML and Markdown exports: they finish before the export menu's dismissal is over, and presenting into that race showed nothing while a retry stacked the sheet up to three times; the share waits for a settled window and presents once (32d4856)
- The exported PDF, HTML and Markdown carry the prose alone: the small marks that name the web page a sentence leaned on no longer leak into the exported document as raw bracketed text (86dcdb7)
- The row of pages behind a reply no longer disappears the moment prose appears anywhere in the turn: it steps aside only while the answer is actually being typed, so a search made after a short sentence keeps its list under its own work trace (ed70f24)
- A citation marker no longer shows as raw text before its number arrives: the open paragraph lost its numbers whenever another message finished drawing, and a marker's opening characters were drawn as prose, so the marker could be read for a frame or two before it became its number (abeb620)
- The row of pages under a reply no longer rides up and back down when the answer starts: the line the loading dots sit in gave its space back a beat before the first line of the answer was painted, and the answer now takes that space frame by frame as it grows into it (90f26db)
- That row no longer blinks when a tool call reports: a step changing status redraws the reply around it, and the row was redrawn with it, so its site icons were fetched afresh and the loading dots started their entrance again under it (90f26db)
- The loading dots no longer flash between two rounds of a tool loop: the wait for the next answer can be over in a couple of frames, and a mark that appeared and left that fast read as a flicker, so the dots are only painted once the wait has lasted longer than that (90f26db)
- A reply no longer loses a blank line the moment it finishes: the space under a writing answer matched the room the footer it was holding, and the gap above the answer no longer rides up when the wait ends (099c498)
- A question card stays where it appeared, and answering it no longer slides the conversation: the turn reserves its space instead of handing it back while the reader is filling the form (099c498)
- A question that arrives mid-thread no longer pulls the bubble above it down the screen: the card brings nothing new into view, and the jump that brought it there gave up the turn's pin on the way (72d0848)
- A reply that says a line and then asks a question puts the question under the line: the card the tool draws used to be lifted above the sentence that introduced it (1e92b57)
- The work a turn does before and after a sentence is one row twice, not four: a second round's thinking joins the stretch of work above it instead of opening a row of its own and leaving a copy behind (6de5f36)
- The offer closes when a trial reader buys the permanent unlock, so the purchase shows as done instead of leaving the sheet and its button as they were, and it closes the same way when a trial starts
- The membership row draws the plan the last launch settled on, and claims no plan at all until the App Store and the trial have answered, so a paying reader is no longer shown as free for the first seconds of every launch
- A tool row just above the panel's Disable all and Enable all buttons could not be switched on: the switch ignored every tap while the row's own text still worked. The bar is drawn by the app now, so it only takes the taps that land on its buttons (df613ba)
- Where You Are, Calendar and Reminders change language with the rest of the app: their names and sentences were read once at launch, so a switch left those three rows in the old language while every tool row under them followed the new one (d017306)
- An answer no longer prints the page's address after the number that already names it: a model that wrote the citation marker and the same page as an ordinary link left a raw hyperlink at the end of every paragraph, and the repeated link is now discarded with the marker (04f4233)
- Web Search no longer believes a results page that answered one word of the question: an engine that distrusts the caller still replies, with a 200, for whichever part of a query it kept, so results are now read back against the query, and a page missing most of it goes to the next engine (e0178a9)
- Read Page no longer returns template source where the article was: every tag was cut at its first `>`, and Wikipedia keeps its own template source in an attribute that holds one, so thousands of characters of wikitext sat at the top of the page the model read (e0178a9)
- A formula the model padded with spaces inside its `$` delimiters now renders, instead of leaving its TeX on screen with the bracket beside it drawn as a one-character formula, and a formula holding an escaped `*` renders instead of dropping to a block of raw TeX (b243ab9)
- An answer followed at the bottom no longer steps a line at every new paragraph: the gap above a paragraph was counted outside the live text, or opened whole when the paragraph came in with its break, and landed in one frame; it now waits inside the live text and is uncovered with its line (b211d7c)
- A paragraph that finishes streaming no longer lands in one step: the line the live tip was still uncovering is handed to the finished block and released over the next frames, so an answer followed at the bottom keeps moving instead of pausing and jumping a line at every paragraph end (3a1cb03)
- The setup guide no longer returns to a phone that already picked a model: a trial ending stripped the preset that carried the selection, and the guide read that as "no model yet"; completion is now remembered, with older phones backfilled from their default model (d803b4d)
- Folding the Duo or rotating an iPad now re-lays the conversation out on the display it lands on: the chat was pinned to the previous screen's width and clipped off the smaller one until an unrelated change refreshed it (a20ee86)
- Picking or dropping a preset no longer moves the page: the block its questions live in was counted three bars tall on every screen, and on a phone where that did not fit above the input box the page gave way by the difference, once when the questions arrived and again when they left
- The empty page with no questions to open with ends at the preset cards: the block under them was still reserved for questions that are not there, so the keyboard stopped a blank block below the cards instead of under them
- A chat's preset is not cleared while the App Store is still answering at launch: the free-plan cleanup ran on a half-read entitlement, so a paying reader lost the preset on the first launch after a device restore and a trial reader lost it on every launch of the three days (dd8c9e4)
- A trial's start is the App Store's own purchase date rather than a tap the app remembers, so deleting the app, moving to a new iPhone or changing the clock cannot start a second 72 hours (c14273e)
- A clock put back cannot stretch the trial: the purchase Apple hands over carries the moment it was signed, and the trial is judged by the later of that and the device's clock (c14273e)
- Standing on the cached Pro record while the App Store cannot answer is bounded by launches as well as by days, so a clock put back no longer makes the thirty days last forever (c14273e)
- A Pro record too old to stand on is no longer deleted: fixing the clock, or reaching the App Store once, is enough to have it back (c14273e)
- Key Sync stops uploading once the plan behind it ends: the switch stays where the reader left it, because that page is the only place the shared copy can be taken back out of iCloud, but what an upload asks is the entitlement itself (c14273e)
- Setting the iPhone's clock back no longer renews the free allowance: only a period that comes after the one on record resets the count, so a clock put back a month is not 50 more messages (c14273e)
- A refunded message goes back to the bucket it was charged to, so a failed request that straddles a day or a month boundary no longer hands a spent trial another message (c14273e)
- The trial is read again the moment its 72 hours run out, so Pro does not outlast it in an app left open, and the paywall offers the purchase again the next time it is opened (c14273e)
- The key that seals this iPhone's cached Pro purchase is no longer replaced when the Keychain merely refuses a read, which used to make the record unverifiable and drop a paying reader to the offer (c14273e)
- A launch that cannot reach the App Store no longer leaves the entitlement half-read: the trial read settles even when there is nothing to read, so a chat's preset is still restored and the free plan is still cleaned up on a restored iPhone's first offline launch (c14273e)
- Pro's cached grant works again on the iOS versions that cannot name the Apple Account, where an empty name discarded the record and showed a paying reader the offer on every offline launch (c14273e)
- A failed context fold says so in its own alert instead of the free-limit one, which offered "Unlock Pro" for a request the reader had already paid for with their own key (c14273e)
- A Keychain write that fails no longer deletes the record it was replacing, which could leave the cached Pro purchase gone with no trace of what it said (c14273e)
- A trial's last day is announced: the card that said how many hours were left never opened, because it asked whether the reader was Pro and a trial makes them Pro by definition (dd8c9e4)
- An empty answer from the App Store no longer takes Pro away on its own: with a confirmed purchase in the record the App Store is asked a second time, which covers the wait a fresh install spends before the receipt arrives (dd8c9e4)
- The free trial's message count is read only from its sealed Keychain record: a well-formed copy written into the app's settings file used to be accepted as a migration and then signed by the app, which refilled the 30 trial messages on every relaunch (a5a0b65)
- A quota record that fails its signature now counts as a spent trial instead of a fresh one, and the Secure Enclave key is fetched as a key rather than as a handle to one, so the seal is actually applied (a5a0b65)
- Pro comes from the App Store again rather than from a plain yes in this iPhone's settings file: a refund, a revoked family share or a different Apple Account now takes it away (a5a0b65)
- The one Pro record kept for the first frame is sealed, device-only and bound to the Apple Account that paid, so a restored backup cannot carry it to another account (a5a0b65)
- A hold on the transcript text selects a word and keeps it: a press that stays down is no longer read as a tap on the page, so the highlight and its edit menu stay instead of vanishing (f5dd2a9)
- The keyboard comes up and goes away on the tap again: the edit menu no longer reads the clipboard to decide whether Paste is worth offering while the keyboard becomes active, and putting the keyboard away no longer waits for the page first (f5dd2a9)
- The keyboard stays smooth in a conversation with photos: each show or hide rebuilt the whole transcript, megabytes of base64 among it, on the main thread while the keyboard animated; an unchanged conversation now reuses what it built (f5dd2a9)
- The conversation list opens on a page, not on the whole library: it mounts the newest 150 rows and adds another 150 at the end, so the first open no longer builds a view for every one of 1,047 conversations, and a row's title and time are formatted once when the list is fetched (762e027)
- The conversation list opens without re-measuring itself: the drawer handed its list an open/closed flag, so every open and close rebuilt all 1,047 rows on the main thread (340ms on the phone this was measured on) while the panel slid, and now it only moves its scroll offset (762e027)
- The keyboard stops stepping once a conversation has been switched to: the drawer stays mounted off-screen after its first open, and every keyboard frame counted as a window resize, so the parked history list was re-measured on the main thread inside the keyboard's own animation (f5dd2a9)
- A streamed answer keeps the blank line between its paragraphs: the paragraphs after the first one were drawn flush under the one above while the reply was streamed, and opening the chat again put the space back (744ca66)
- The conversation list is there as the sidebar opens, even with a thousand chats: every list read also loaded each chat's whole transcript, 248 MB in a real library, so the first drawer after a launch sat empty. Messages now sit beside the row, so the list reads only what it draws (14ce519)
- A backup file's header is range-checked before anything is allocated from it, so a crafted or corrupted file is reported as damaged on import instead of trapping on a length above the range an integer can hold
- A coordinate pair handed to Search Places is now looked up and comes back as the street address and area it sits at instead of as the same pair, and a pair the phone cannot name, such as open water or a building too new to be on the map, still comes back as itself (1e5ab5f)
- A nearby search told to start from where you are used to search for a place literally named "here" and came back with something on the other side of the world (1e5ab5f)
- The confirmation card ignored the app's accent colour and always drew in blue: it used the system accent instead of the theme's, and a deletion now keeps red on purpose (339f262)
- The calendar confirmation setting snapped back to Every Time whatever was chosen: the menu row it used was keyed on its own value, so changing it rebuilt the row mid-change and the rebuilt menu wrote the old choice back (339f262)

- Deleting an ordinary event was impossible: the check that asks for an occurrence on a repeating event was inverted, so every single event was refused with "this event repeats", and the model kept retrying with the right id and a different occurrence each time (60421b4)

- An event created in a conversation could not be changed or deleted afterwards: the id the calendar tools handed out was not the one the phone looks events up by, so the app answered no event matches for an event it had just made (5b401bc)
- Naming an account where a calendar belongs ("Gmail") now says that it is an account and lists the calendars inside it, instead of claiming no such calendar exists (5b401bc)

- Reading one calendar by title could return another account's events when two accounts held a calendar with the same name (f70b8dc)

- Travel Time no longer hangs when the model asks for a trip from here and also asks where you are in the same round: the second request replaced the first one's place in the queue, so the first call never came back (9b04ff3)
- A place or travel question that cannot finish gives up and says so instead of spinning, because the fix, the lookups and the route each have a bound and the trip as a whole has one too (9b04ff3)

- The row of pages under a reply holds still when a thought lands: the line of waiting dots left a frame before the step that answered it was drawn, so the row rose by the line's height and came back down; the line now stays until the answer has a word on screen (569666e)

- A reply that lists its pages one marker per line draws them as one row of numbers: a newline is a hard break in the transcript, so five sources came out five rows tall and read as a column of stray digits (060dfe6)
- A citation marker is never drawn as a formula: a reply that listed its pages one per line had the two URLs holding `_` or `=` read as TeX by the block-math rule, so they came out as an italic KaTeX run with the chip missing, while the markers beside them drew normally (8eec398)
- The list of pages stays under the answer: a turn that searched in one round and answered in the next kept the row in the searching round, so it read as a citation row over the reply, and only a reload put it back under the words (67b9c37)
- The Auto Expand Work Trace switch decides the work row on its own: a row already on screen follows the switch when it is changed, and a turn drawn under the other value no longer stays folded after it is turned on (b541423)
- The Settings gear at the top of the sidebar answers every tap on it: a few points of its target sat past the navigation bar's edge, where the bar takes no taps, so half the glyph was dead; the whole button now sits inside the bar and is a little wider (4ac25dd)
- A finished tool call updates its own line and time without redrawing the calls above it: the row keeps each step's node and changes only its header, so the list no longer flashes as a call reports (4bdd953)
- The wait between a call and the next token is a line of dots under the work row, not a step inside it: a model that thinks nothing and calls nothing still shows the wait, and the step that answers the dots lands without moving the source row (4bdd953)
- The work row's leading dot no longer breathes: it states that the row is live and leaves the motion to the step that is out (4bdd953)
- A turn that searched and then thought again lost its list of sources when the second round arrived, and drew it twice when the answer started; the list now waits in the round still on screen, so later thoughts and calls push it down, and moves under the answer only once it has a body (42a4e25)
- The keyboard lifts a transcript the reader reached by hand, not just one the jump button parked there: the at-bottom test allows a short drag, a bounce no longer beats the lift, and the page's own all-clear counts too (6f27137)
- Opening a reply whose work was a single step showed an empty card: the payload it had been drawn without was consumed by the header refresh before the body could be filled from it
- A tool step opened its panel from the first thought's round only: the lookup trusted the message a step is drawn under, which for every later round is the one that started the turn, while the step's own id carries the message it came from, so the rest of the turn read as unresponsive
- A reply no longer draws a line twice while it streams: sealing a finished block now repaints the live tail in the same frame, so a paragraph is not shown once in the finished text and again at the tip until the next paint pulls the copy away
- The jump to the newest line under a running reply no longer freezes it for a moment: the page's own scroll is marked as one, so it is not read as the reader dragging
- Only a real finger can take the page out of following: a scroll the page made itself, from a rebuild or from that same jump, used to clear the state as if the reader had panned away
- A step that is still being written shows what it has said so far the moment it is opened, and keeps filling in while it stays open: the stream was painting into the message that had no card left, so the text only arrived once the round ended
- A work step the reader opened stays open while the round that holds it keeps writing: the next card no longer folds it, a step is drawn once rather than twice after a re-render, and every step inside a row starts as one line whatever it was opened as
- The work row stays as the reader left it: a row that was opened no longer folds shut when the next round of the turn arrives, and new steps no longer move the page under the finger
- Dragging a message that is still waiting for its reply holds: the touch takes the viewport the moment it lands, so the first reasoning block no longer pulls the bubble back to the top of the screen (c1ec8df)
- The statistics panel's first-token wait and LLM time now start when the request is sent instead of after the response headers arrive, so a slow provider no longer reads as a few milliseconds of thinking (2c9c22e)
- A legacy row whose provider protocol is unknown now shows one prompt total instead of cached and uncached rows that could add up to more than the prompt (2c9c22e)
- The reply footer now rebuilds a legacy Claude prompt through the protocol it was saved under, matching the statistics panel instead of showing only the uncached input (2c9c22e)
- Scrolling away from a turn while it is still loading now lasts: the first reasoning or body block of the reply no longer drags the page back to the sent message, and the page only moves when the reader moves it (768769f)
- Opening the keyboard leaves a short conversation where it was instead of travelling up by the keyboard's whole height, so the band of blank above the input bar is gone (a972236)
- A reply that is still streaming can be scrolled away from: the transcript no longer re-anchors the turn under the finger and pulls the reader back to the top, and the reply keeps streaming while they read (a972236)
- The end of a reply lands in one step: the finished turn's footer is no longer rebuilt a second time when native confirms it, which removes the flicker and the small upward nudge just after the text stops (a972236)
- A reply the provider throttled is waited out instead of failed: a 429 that survives the two quick retries gets a third on a patient schedule, the wait the provider names when it gives one, up to twenty seconds, so a key counting requests per minute costs a pause rather than the turn (096f601)
- The built-in web search spaces its page loads a second apart and retries a refused one after the wait the engine names, so a round that asks several searches at once no longer reaches an engine as one burst (096f601)
- The compaction card answers the first tap: the transcript hands the view a fresh node on every payload change, and a row that is its own element had no id to be found by across that swap, so a tap that straddled one was dropped and only a later tap worked
- The compaction rule answers a tap at the end of a transcript even when no release click arrives: the scroll view is usually still settling there and spends the click on that gesture, so the tap is applied from the press itself if no click follows it
- Compact now shows its work instead of looking like a dead button: the running row was being swallowed by the settle path, which compares message ids and so never noticed a payload that added a rule, and the transcript never changed until the chat was reopened
- A compaction you started that fails now says so instead of vanishing, and a pass you started brings its own row into view while a pass the app started on its own never moves the page
- A failure lands in the reply that is already on screen instead of rebuilding the transcript, so the card no longer moves the page the reader was on, and a reply that stopped halfway now shows its reason straight away instead of only after reopening the chat
- Stop now ends a tool round that was already past its tools: the pause before the follow-up request used to ignore the cancellation and send the results anyway, so the turn the reader ended carried on by itself
- A reply cut off by the provider's output limit no longer runs the tool call that was still being written, which used to fail as malformed JSON, retry, and fail again
- A tool round the reader stopped leaves no half-finished card spinning, and the call it never answered is left out of the next request instead of making every later message fail
- A Max Tokens value above the model's own reply limit is now sent as that limit instead of failing the request, and the parameter page says what the limit is for the model in the current chat (8e1a339)
- A Claude reply is no longer cut off at 8,192 tokens: the Messages API makes the reply budget mandatory, the app had been sending a constant while every Claude model states 128,000, and nothing told you the answer had been truncated (8e1a339)
- A model whose name adds a word the catalog does not list (`qwen3.8-27b-splash`) takes its window from the model it extends instead of 128K, and a model listed only by a provider without an API host (Qwen3.5-0.8B) is found at all (8e1a339)
- The model catalog asks for updates when the app returns to the foreground, not only on the next cold launch, and a copy left over from an older app version no longer reports itself as up to date while being unreadable (8e1a339)
- The What's New card stops coming back on every launch on a device that once ran a development build: the card had been pinned on by a developer switch that survived the App Store update, and a release build now clears it once and lets the dismissed version decide again (8cace93)
- A running compaction brings its row into view and counts the seconds in a long conversation: past the progressive threshold the transcript skipped the row's focus and clock, so the count froze at its first reading and nothing scrolled to the pass
- The ring and the statistics panel now show the figure the cut bought: a pass adds no message, so the figures kept the pre-fold total until the next request was billed
- Compact no longer spells out why it cannot run: the entry just greys out and does nothing until there is something to fold, and the caption is gone
- Old conversations now show a real cache share: a legacy row whose provider is in the current list is rebuilt exactly, Anthropic's raw input plus both cache counters and OpenAI's prompt as-is, so the panel no longer withholds the figures; one whose provider is gone still shows its raw count
- A request that cannot reach the provider fails at once instead of parking the reply for thirty minutes, the wait for the first bytes is bounded, and a stream that goes quiet mid-body is reported as stalled (734c781)
- A model staged for a provider carries the window the resolver decided for it, and the row created at Save carries it verbatim, so a window the provider stated is no longer replaced by the catalogue's number (7c557dc)
- The ring above the composer re-reads when a model's context window changes, so a conversation that already holds figures is not left with the pre-change denominator (b82584f)
- The history drawer answers an immediate tap after a cold launch: the pass that fills in older conversations' subtitles ran on the main thread just as the first screen appeared, so the first tap or swipe waited behind it and the drawer slid open in steps (cd87df3)
- The strip just above the input box takes taps and drags again: the composer's invisible canvas could stay as tall as a grown card after a draft shrank, so it swallowed every touch in that band and the reply footer could not be dragged sideways at the bottom of a chat (0cf7787)
- A reply that thought and then answered, without calling a tool anywhere, keeps its work trace when it finishes: the row was read as calls alone, so the whole line left the page the moment the answer settled and only came back when the conversation was reopened
- The steps already on screen hold still when the model starts another round of the same turn: each round arrives as a fresh message, so the transcript redrew every card to make room for it, and each finished call and the waiting line flashed and reflowed the page right after a call reported
- The three dots under a reply leave once, when the turn's first thought or call lands, and stay away for the rest of the turn: tied to whether a step was running at that instant, they came back in the gap between a thought and a call and left again when the call started, so they blinked twice a round
- A restored chat keeps the summary its folded history was replaced with, the preset it was filed under and its own memory switch: the file left all three out, so a restore re-sent folded history in full and re-filed every chat as custom
- A model typed in by hand survives a restore as a hand-written model, and a provider keeps its logo and a preset its identity, where the file used to drop them and the next model refresh deleted the model
- A backup no longer carries the purchase cache or the device's own sitting state: the export took every preference except system keys, so a restored file could make the app look subscribed and moved another device's state here
- The Keys row in Settings follows a language change like the rows around it, instead of keeping the language the app was first drawn in (c5209c2)
- The Pro pill is drawn in the reader's accent instead of the system blue, and it keeps its own width: in a row whose title was short it was handed a few points and drew a lock and an ellipsis where the word should be (ff5cfd1)

- A restore no longer renames another device's folder: a folder's name is what the phone and the installation that wrote it are called, and the Restore screen lists it as it is (f87e69d)
- An installation keeps its own id through a restore instead of adopting the one a file carries, so two phones never back up into one iCloud folder (f87e69d)
- The restore list shows each backup's folder in full instead of cutting it off in the middle, so the one path it names can be found in Files (f87e69d)
- A free plan no longer watches a preset card light up selected on every cold start and go out a beat later: a preset matching the configuration is not shown as selected once the entitlement has answered, and a deselection now survives a restart (9e399c5)
- A reply starts writing as soon as its first token arrives, even while the thought above it is still catching up: the answer waited for that thought to finish typing, so a gateway that hands over a whole block at once left the page blank for seconds after the thinking had already arrived (a755505)
- An opened thought keeps pace with the model instead of trailing it: the card typed at a fixed pace while the model emitted two or three times that speed, so a long thought ended hundreds of characters behind and kept catching up after the model had moved on (a755505)
- Thinking time is the thought's own arrival: the figure ends at its last token instead of at the answer's first word, so a pause between finishing a thought and starting to write is no longer counted as thinking (a755505)
- The reply above a running compaction no longer loses its body: the running row is a rule the transcript cannot settle in place, and the rebuild that follows emptied the settled body without leaving a shell to put it back into, so the answer above the divider was blank until the pass ended (753ed21)
- The compaction rule states the whole prompt after the cut, not the summary's own size: the card said 25K to 4.2K for a pass the panel scored at 7.1K, because a summary that thought before it wrote counted reasoning that is never sent back (d70411c)
- A call that reported while its line was already on screen left the turn's total stale, because the in-place update never handed over the seconds it now carries as data: the figure the row adds up could stand at what it was before until the row was rebuilt (5c4a58b)
- A cited site whose crest lives on its www address no longer falls back to an initial: the disc asked the bare domain, which for a university answers nothing (a183a91)
- The icons in the sources panel are kept too, not only the three under the reply, and deleting them costs one fetch rather than a missing icon: the cache is an accelerator, and a deleted, corrupt or unreadable entry is retried and written again (a183a91)
- A cited site whose icon is entirely white no longer draws an empty disc: the check read transparency alone, so Oracle's investor site, whose favicon is a 16x16 square of pure white, passed it. An icon is kept only if it puts ink on the white disc it sits on (92535a0)
- Two hosts of one site wear one disc: a reply that read the Chinese and the English Wikipedia wore the same logo twice. A page joins the site its host already has a bundled logo for, and otherwise loses a leading www (d199624)
- A site's own pages wear one disc: a page now belongs to the domain its owner registered, so the four hosts of a university stop spending two of three discs on the same crest (6172502)
- A crest is fetched from the host the page came from, and from the site's own domain after it: asking the bare domain first turned Peking University's crest into an initial, because that address answers nothing at all (146cd92)
- A development build no longer costs a paying reader their Pro: sixty launches of a build that can never see an App Store purchase spent the whole allowance kept for the App Store not answering, and such a build now neither spends it nor clears the record (8fff7b4)
- A provider on DeepSeek's own API reports a cache share at all: its counter arrives at the top of the usage block rather than inside prompt_tokens_details, and reading only the OpenAI shape announced 0% on every step (b0678f9)
- The switch that decided whether a reply was read for a title is gone: whether a reply helps is now decided per conversation, so the row asked a question no reader could answer (7c3a460)
- A finished answer ends with its own tap again: the cue was gone, so a reply that had finished felt like one that had stalled. It still stands down while the system's task card is announcing the same completion (5b562ac)
- The memory reveal's tap obeys the Haptic Feedback switch: it built its own generator and fired regardless, so a reader who had turned the taps off still got one every time an extraction wrote an entry (5b562ac)
- The gap between the last reply and the composer is the same after an answer streams as after the conversation is opened again: the space held for a reply's own row stayed on the message once the row had arrived, so the tail of a finished turn sat a line too high until it was rebuilt (556dcd1)
- A reply that took a tool round no longer shows a blank band between its work row and its answer: the rule that scoped the reserve matched nothing on iOS 17.5, so every message kept the space whether it had a row there or not (556dcd1)
- A slow frame no longer holds the answer back: each step was booked against a frame time clamped at 40ms with the rest dropped, so a slow frame cost text while the model kept arriving, and a long reply finished on screen seconds after the model had (4f9e79d)
- The typewriter's per-frame work no longer grows with the answer: the wait line rebuilt the whole reply as a string every frame, and both it and the line curtain kept measuring layout after they had nothing left to give back (4f9e79d)
- A reply with a sources row no longer shakes while it streams: the pin that holds the reader's own message still corrected its position three times per painted frame, up to 180 times a second, for a message that grows underneath rather than above (99c117e)
- Dragging back to the newest text follows again, and a reply with no sources row behaves like one with: the grab itself counts as leaving the bottom, and a reader parked there during a reply is following again the moment it ends (16e1519)
- The loading dots no longer drop a line and vanish when a turn's first thought lands: the step that ends the wait arrives with the line that names it, which pushed the dots down, and a step taking over now ends them in that same frame instead of fading them where they had been moved to (1645abd)
- A line the stream has just sealed no longer looks covered by the block after it: the space it gives back was taken from the middle of the last line, so the table or the paragraph below was drawn from a cut that divided it, and the hold now stops between two lines rather than inside one (1645abd)
- A line of an answer no longer blanks for a frame and fades back in when the reply is repainted: every character already on screen was rebuilt as a fresh fade-in, and what is already painted now comes back as plain text with only the ink that is new fading in (1645abd)

### Removed

- The Show Tool Result Size setting: the figure it controlled now lives in the tool panel, beside the result it measures
- Automatic compaction is gone: the app no longer starts a summarizing request on its own after an answer. The default budget fired at a few percent of a large model's window and a failed pass looked like the app doing nothing, so folding now happens only from the composer's entry (fcf219e)
- Clear Context is gone, with compaction in its place: the toggle only held earlier turns back from the request until the app was reopened, and a new chat already carries every setting the conversation had
- The card that appeared after Web Search was switched on is gone: it repeated a fixed engine order the settings can change, and it arrived after the choice rather than at it (6e35ea3)

## [1.1.9] - 2026-11-22

<!-- build 71 | since 1.1.8 (4adc5d5) | 4adc5d5..4a67897 | 102 commits -->

### Added

- Adding OpenCode or OpenCode Go fills in the session header their API requires, so a newly added key works without a custom header being typed by hand (4475b6c)
- Hardware keyboards and the iPad menu bar get New Chat, Chat history and Settings on Command-N, Command-0 and Command-comma, so the app can be driven without leaving the keyboard (73b1e7b)
- A file or photo can be dropped anywhere on the chat, not only on the input box, and the rows and controls react as a pointer moves over them (b8d52cd)
- The conversation answers back: a tap when a message is sent, a softer one the moment the reply starts arriving, and one when it finishes, with a Haptic Feedback switch in Settings to turn all three off (a698780)
- The conversation list can be brought back with a swipe from the left edge of an iPad, and put away by dragging the divider beside it to the left, in addition to the header button (fb16c83)

### Changed

- Reasoning and tool output are no longer filled cards: a thin accent rule and secondary text mark them as annotations, so the answer stays the only filled surface in a turn (71a0d73)
- The chat column is wider on an iPad: the reading measure and the composer grow from 720 to 780 points, so the input box no longer floats with 105 points of empty canvas on each side, while its edge, the prose and the iPad header buttons stay on one vertical line (4286a82)
- The conversation list is 320 points wide on an iPad, the width Apple's own iPad sidebars use, instead of 280, so long titles truncate less and the chat column beside it sits 20 points closer to the list (4286a82)
- The model panel is one list under a system navigation bar: Manage and the add button are bar buttons with full-size targets, the search now covers favorites as well as providers, and favorites is the list's first section instead of a second page, so the page dots are gone (77ad124)
- Search sits at the top of the conversation list whenever the list shares the screen with the chat (iPad and an unfolded Duo, both orientations), and keeps the bottom toolbar on the full-screen drawer, so the Duo no longer drops the field to the bottom in landscape (37e3dd8)
- The Duo cover's search field now uses the system Liquid Glass capsule instead of a fill that matched the canvas and left no visible container (37e3dd8)
- Settings sits in the list's top bar when the list shares the screen with the chat (iPad and an unfolded Duo), so it no longer competes with the input box at the bottom (9504649)
- Folding or unfolding the Duo no longer rebuilds the conversation: the chat keeps the same view across the drawer and sidebar modes, so switching displays is a layout change instead of a transcript reload (0024233)
- On the Duo's cover display the conversation list also closes when you tap the strip beside it under the right-hand Dock (8eb7e41)
- On iPad the conversation list is a sidebar that stays open beside the chat in both orientations, and the iPhone Duo uses the same sidebar when it is unfolded wide enough for the chat to keep a column beside it (9101f2d, a5f2056, a7839d2)
- The Duo's inner portrait now splits at 249pt of list beside a 420pt chat instead of opening a 380pt drawer over most of the screen, and a narrow sidebar puts the time under the conversation title so the title keeps its line (b957f66)
- The conversation beside the list no longer lifts when you type in the list's search field on a display that shows both columns at once (an unfolded Duo): the keyboard belongs to the column you tapped, and moving the caret to the chat still lifts it straight away (94f36c4)
- The conversation title on the unfolded Duo's portrait now uses the side the new-chat button left when it moved to the Dock, instead of staying clipped to the old two-button inset (94f36c4)
- The Duo cover's conversation list is just its title and a Settings gear now: the close button, the new-chat button and the foot-of-list Settings row are gone, closing the page is the display's own Dock control, and the list stops at the Dock column instead of running under it (94f36c4)
- The Duo cover's conversation list has a fixed header and search field instead of the system navigation bar, so opening it no longer shifts the list and search no longer lands in the side status column (b957f66)
- On the Duo's inner portrait the new-chat button sits in the right-hand Dock below the Wi-Fi glyph, centred on it, and the navigation row no longer draws a second copy (97abc97, 0ff962e, a70870b)
- The Duo refreshes its layout when moving between the cover and inner display or rotating; the app now re-evaluates its window and screen metrics whenever the measured window size changes (b957f66)
- The Duo no longer hangs when rotating between portrait and landscape: the folded cover keeps its full-screen drawer in both orientations while the unfolded screen keeps its sidebar, so the shell no longer swaps containers and rebuilds the chat mid-rotation (5cdd1c7, 806c849)
- Closing the conversation sidebar slides the chat back at the same pace as the panel instead of snapping it into place while only the panel animated out (a5f2056)
- The history panel pushes the chat aside with the same motion on iPhone and the iPhone Duo, and the strip of chat left visible beside it is dimmed so the panel reads as the front surface (a5f2056)
- The sidebar no longer carries a second history toggle beside the chat's own, and Settings moves from the sidebar header to a labelled row at its foot so the column title keeps its full width (8d336ca)
- Settings opens as a centred form sheet on iPad instead of a page that filled most of the window, and it now closes with a Done button (ef494cc)
- On iPad and an unfolded iPhone Duo the conversation is set as a centred reading column instead of running edge to edge: prose, the starter cards and the input box are capped at a comfortable measure, and the history panel opens at sidebar width rather than covering the window (6e57a69)
- Rotating, resizing or splitting the window keeps your place in the conversation instead of reflowing onto different text, and a reader who was at the bottom stays at the bottom (4287925)
- The top-right new-chat button steps aside while you are on the starter page, because starting a chat from the page that is already a new chat only restored the configuration it was showing (c2e99ab)
- The conversation list on a large iPad in landscape is wider and now has its own background and a thin divider, so the chat reads as a separate page instead of both blending into one white field, while the conversation keeps its width (fccd814)
- The sidebar keeps the same separation from the chat in every theme, so Nord's light list no longer fades into the page and its dark list no longer reads as its own panel; turning on Increase Contrast deepens both the list and the divider beside it (14f6bd8)

### Fixed

- On iOS 17.5 the setup guide, its close button and the transcript respond to taps again: the composer host filled the whole chat and that OS dropped touches outside the input bar instead of passing them down, so the guide was dead and tapping could not dismiss the keyboard (b7176a3)
- A freshly installed app no longer asks for photo library access when it first opens: the ask comes only after Choose Photos, not from the plus button, which also uploads files and opens the camera, and declining it still opens the picker (12639c6)
- OpenCode Go shows the OpenCode mark instead of a letter avatar (0ec6e0f)
- Closing Settings after folding the iPhone Duo to the cover leaves the chat running the full width of the display instead of stopping short of the status column: the display questions resolve while Settings has the chat window hidden, and the chat rebuilds for the display it lands on (9bf8183)
- The conversation list keeps its title and Settings gear in place when the keyboard opens on an unfolded iPhone Duo in landscape, instead of swapping its header row for a system bar and sliding with the keyboard every time the composer or the search field is focused (a495522)
- On iPad the history and new-chat buttons and the input box sit on the same vertical line as the chat text in both orientations, instead of the buttons on the column's edge and the prose 90pt further in beside the sidebar (fcc9d55)
- A model picked right after adding its provider from the model panel is the model the chat sends with, instead of the first message answering that no model is selected until Settings refetched and saved the provider again (1096259)
- The Duo cover's conversation list no longer stops two Dock widths short of the right-hand column: the band it leaves for the display's status column is measured from the page's own width, so a fold that lands with the side safe area still applied no longer takes that column out twice (94f36c4)
- The model picker shows the same long search field above the list on every display instead of a navigation-bar button on iPad and the Duo, and swiping between Favorites and Models no longer re-lays the pages out mid-swipe (77ad124, 94f36c4)
- The Settings gear on the Duo's sidebar now opens Settings; the button was firing, but the state change that opened the sheet never reached the presenter on that display (2895bbd)
- Folding the Duo from the unfolded landscape no longer leaves the cover on the sidebar layout: the chat re-evaluates its container from the window's real size, so the cover shows the conversation and responds to taps (e760c5f)
- The Duo cover's conversation search now puts the keyboard away when you tap the list, the header or Settings, when you scroll the list, and when the drawer closes (476a668)
- On the iPhone Duo's cover display the history drawer now fills the screen and leaves the right status column as its chrome, so there is no dimmed strip or exposed chat peek (b957f66)
- The chat on the iPhone Duo's cover display stays inside the 382pt content column instead of running under the right-hand status bar, and the input box uses the same column as the transcript (b957f66)
- The reasoning panel no longer opens taller than the iPad window it belongs to, and code and formula blocks measure at their real column width the first time they paint instead of at screen width (a9c1b89)
- The input box stays on the keyboard's top edge in an iPad window, a Split View column or Stage Manager, where it used to rise by a whole keyboard height and leave a blank band underneath (3c8d4de)
- The history button and the chat title no longer sit underneath the window controls iPadOS draws in a window's top-left corner (3c8d4de)
- A run that finished after its chat was moved to another conversation closes its system card with a sentence instead of leaving the last phase on screen, so the small island's tick and the expanded card no longer disagree (8bf56a3)
- Tables whose rows carry several prices suddenly spilled into one long cell per row, because the renderer mistook the currency dollars in a row for the start of a math span and swallowed the pipes between them (12559db)
- The chat header keeps its place while the keyboard comes and goes: the chat page no longer sits inside a navigation stack, which re-laid the page with a smaller top safe area on every keyboard show and carried the title and both edge buttons up with it, then left them there (29b9d7e)
- The starter cards keep one clearance to the input box on every keyboard: they dock to the top edge the input box actually draws at instead of to the reserved height, so a third-party keyboard no longer moves them after they land or leaves a different gap from the native keyboard (29b9d7e)
- The starter cards no longer dip for a frame when a keyboard announces its input-accessory bar before the keyboard itself: the page only ever travels up toward the input box (29b9d7e)
- The send button's haptic lands with the tap as one crisp tick, instead of a low rumble arriving a beat later with the keyboard dismissal and the system's task card, and an edited message sent again gets the same feedback instead of none (a698780)
- The strip above the conversation search takes the list's own surface, and so does the band beside it, so the top of the sidebar no longer stays system-white under Sepia or any other preset (6baeb8f)
- Changing the theme with Settings open repaints the page behind the sheet in the same frame as the sheet, instead of the sidebar and the transcript switching in blocks a moment apart (2895f33)
- A code block's fence no longer leaks into the text around it: the backticks that arrive before the fence is complete were painted onto the paragraph above the block, and the block itself could keep a stray tick at its end, so an answer read differently from the same conversation reopened (526f1bb)
- A code block that streamed in keeps its copy button once the answer settles, instead of losing it until the conversation is reopened (b2e8288)

## [1.1.8] - 2026-11-02

<!-- build 56 | since 1.1.7 (d685a0c) | d685a0c..4adc5d5 | 16 commits -->

### New Features

- About has a page on Bayes' theorem: the formula set as a fraction, the minister who never published it, and why a language model is that one line run billions of times (5f7a3da)

### Changed

- The model now knows what time it is without being told in a prompt: every user message carries the local time it was written, so questions about today, now or how long ago something happened are answered against the clock instead of the training data (bef66e6)
- That time travels with the message rather than inside the instructions, which means a conversation no longer rewrites its own system prompt every minute and the prompt cache keeps answering from the same place it left off (bef66e6)
- The prompt template editor offers only the model ID now: the timezone rides the send time on each message, and the rest of its variables are gone along with the cache warning they needed (bef66e6)
- The developer contact address in About and on the privacy and terms pages is now support@bayeschat.xyz, so reaching support no longer depends on a mailbox a provider can shut down (4008124)
- Contact Developer drafts the message with the app version, device model, iOS version and app language already in the body, so a report arrives answerable instead of prompting a follow-up question (6273320)

### Fixed

- Scrolling text stops exactly at the input box: the card's shadow no longer spills a hazy band above its top edge, so the last line dissolves behind the card instead of running through a narrow dirty strip (64ab810)

### Removed

- Current date, current time, current weekday, current datetime and timezone prompt variables, replaced by the send time on each message (bef66e6)


## [1.1.7] - 2026-10-29

<!-- build 55 | since 1.1.6 (d565aef) | d565aef..d685a0c | 188 commits -->


### New Features

- The built-in provider list is data the app updates itself: a vendor that merges a pull request into the public catalog shows up in Choose Provider, without waiting for a new app version (d21e28d)
- Tapping + to add a provider refreshes that list first, with a spinner: a slow or failed refresh just leaves the list you already had, and you can pick from it while it runs (d21e28d)
- A conversation that runs past midnight is split by its date, said once for the whole day on a line of its own, while each message keeps its own time where it always was (6576e3b)
- A conversation that begins today opens straight onto its first message instead of a Today heading, which explained the one thing the reader already knew; a conversation that began on an earlier day keeps its date (d8357fb)
- That date says Today and Yesterday as words, other days by their date, and carries the year only when it is not the current one (6576e3b)
- The conversation list names those days the same way, from one place, so a chat filed under Yesterday never opens onto a page that calls that day something else (6576e3b)
- Memory shows what it just learned instead of saving it silently: a capsule lifts off the memory pill above the composer with the entry in your own words, cycles through the rest when a pass learned several, and leaves on its own, while the pill counts them (12ff2d0)
- Additions only reach that capsule: a reworded or removed entry is a correction, not news, and the list in settings is where corrections show up (12ff2d0)
- The app keeps its model catalogue current instead of waiting for the next release: it checks once a day in the background, and until a newer copy arrives the current one keeps answering (0720b70)
- Reasoning works out what a model accepts even when the app has never seen it: a bundled catalogue of over three hundred models supplies the levels, whether thinking can be stopped, and the model's own default, and it is generated instead of hand-written (f736f22)
- Reasoning has its own panel instead of a row among the sampling switches, so it can explain itself: which levels the chosen model takes, the level it uses by default, and why some models cannot be turned off at all (200a9af)
- The reasoning panel names the model it is talking about and says what will be sent, including when a model does not reason at all, when it always reasons, and when it is not in the app's catalog (200a9af)
- An endpoint the app cannot place ends its reasoning panel with Try smart detection, which opens the engine serving it and the model's own name, read from the endpoint's own model list and both editable by hand (54bf83e)
- That answer is kept for the provider and model it was given for, and printed under the link as what was detected, so the correction does not have to be made twice (54bf83e)
- Detect reads the levels out of the model's own chat template and lists them before anything is saved, and a saved answer draws exactly the chips a known model draws, Off included when the template has a switch for it (15b9a17)
- Detect answers within a few seconds either way instead of spinning: the look-up is bounded, a host that cannot be reached is retried on the community mirror of the same model API, and the sheet says whether the template was not found or the site could not be reached (5f55081)
- A saved detection survives switching to another model and back, and survives the provider being renamed, because the answer now belongs to the model rather than to the provider it was saved under (b2ea5a4)
- An endpoint smart detection has described keeps one correction line instead of two: the detection sheet replaces the hand-written fields link there, since the levels are already the model's own (b2ea5a4)
- The model row in smart detection has a name of its own, Exact Model ID, instead of showing only the value once something had been typed into it (6a4d442)
- Detect keeps a model's quantisation in its name, because a re-published quant is its own repository with its own chat template: an oMLX build of Sage-A1.5 now reads that build's levels instead of the base model's (bd09cfa)
- The second row of smart detection is labelled Model ID rather than Exact Model ID, and the word exact is gone from all 21 translations with it (f3b1f73)
- A detected model whose thinking is a switch rather than a set of levels keeps its Off chip: Ornith-1.5-35B-A3B used to be reported as having no reasoning at all, and its switch was nowhere on the panel (6409a16)
- A model smart detection described keeps the Not correct? Set your own parameters line as well, because the two correct different things: where the levels came from, and which field the endpoint actually reads (05c84a4)
- Smart detection reports the repository and the template on separate lines, and says when a template was read but steers nothing, instead of calling both cases a missing template (1f358c1)
- A chat preset's reasoning panel is the same panel the composer opens: smart detection and the hand-written fields are there too, because a preset pins one provider and model and those answers belong to that pair (0503363)

### Added

- Verify & Fetch Models replaces a provider's model list instead of appending to it, so the models an endpoint stopped offering leave the picker instead of answering with an error when chosen (1986e9a)
- Settings has a Model Data screen: which copy is in use, the day it was published, when it was last checked and updated, how many models and providers it knows, and a button to check now (0720b70)
- That screen lists what the last update changed, so a model that appeared, disappeared or started taking different reasoning levels can be seen instead of guessed at (0720b70)
- Only the part of the download the app acts on is kept: the endpoint, the family of fields and each model's own levels. What stays on the device is about a tenth of it and the original file is never stored (0720b70)
- A copy downloaded before an upgrade gives way to the snapshot that ships with the new version, instead of shadowing it (0720b70)
- Use Built-in Data on that screen drops the download and goes back to the copy that came with this version (0720b70)
- A model typed by hand is marked Manual and survives that refresh: only the models the endpoint publishes are replaced (1986e9a)
- A model the endpoint still lists keeps its favourite, its switched-off state and its context length through a refresh, because only the ones that disappeared are removed (1986e9a)
- The reasoning panel's no-preference chip is called Auto instead of Omit, and says what it does: no reasoning parameters are sent, so the remote model decides (565ba5f)
- A model the app already knows keeps its strip to its own levels: the way to correct it is one line under the request preview, Not correct? Set your own parameters, which opens the same field editor the Custom chip used to (565ba5f, 12064e2)
- Writing the reasoning fields by hand replaces the fields only, not the model's levels: the strip stays, the choice reads Custom, and picking a level goes back to the detected fields (565ba5f)
- The reasoning panel keeps one escape hatch for an endpoint the app cannot describe: send nothing, or write the request fields yourself, and the answer is remembered for that provider and model (565ba5f)
- The box for writing those fields opens at a usable size, grows with the text, checks that the JSON is an object before it can be saved, and comes back with what was saved last time (565ba5f)
- An endpoint the app cannot place at all no longer receives a guessed reasoning field; it sends nothing until the fields are written by hand (565ba5f)
- A model the app has no data for is described as unknown instead of as one that does not reason, and its saved level is reported as not sent (565ba5f)
- A prompt in a chat preset's prompt list can be edited on the spot, from the pencil on its row or a swipe from the left, instead of only being picked (22d2cfb)
- Magpie joins the provider presets with its own bird icon, and typing its localhost:3425 address fills in the name and icon for you (156b102)
- OpenCode providers show the OpenCode mark, so the two OpenCode gateways no longer share the generic server icon (156b102)
- The hand-written reasoning fields keep what was written when they are switched off, so the editor comes back with it instead of an empty box (565ba5f)
- Every reasoning control in the panel, including the field editor's Turn Off, is translated into all 21 languages the app ships (565ba5f)

### Changed

- models.dev on Reasoning Support is a link to the site it credits, and the screen no longer repeats its own name as a section header (41ff26e)
- The settings screen that says which models take reasoning levels is called Reasoning Support instead of Model Data, which described what the app stores rather than what the screen is for (37a7e27)
- The Choose Provider section for servers you run yourself is called Self-Hosted instead of Local Engines, which covers a server on your own network as well as one on this device (7b04752)
- Long-pressing your own message opens the system's own menu with Copy, Edit and Delete stacked top to bottom, where one bar used to hold them and a third action could fall behind an overflow chevron on a narrow screen (894a243, d4b568f, c53d436)
- The menu arrives on the hold with a haptic tick, with nothing drawn on the bubble itself
- A message near the bottom of the screen opens its menu above itself instead of under a panel that would cover the text being acted on
- Everything quiet in a transcript now comes from one small-type scale: the time, the date, reasoning and tool rows, model names and token counts are one of three sizes in a single weight, so nothing reads heavier than its neighbours (65ecc90)
- The token counts keep their capsules, now at the caption size in the theme's translucent neutral instead of a size smaller and a weight heavier than the rest of the row (117dc35)
- A card's title no longer thickens when the card expands; the accent ink marks that state instead (65ecc90)
- The buttons above the message field no longer fade themselves to 55 per cent when switched off; off is the tertiary grey, so the label stays readable instead of sinking towards the background (65ecc90)
- The New session rule drops its uppercase and its semibold letterforms, so it speaks the same language as the date that heads a day (65ecc90)
- The time under a reply and the date that heads a day are set at caption size in regular weight and in the secondary grey, so they read crisp rather than thick and hazy (c36c5d0)
- Small print across a transcript, model names and reasoning and tool labels included, drops from 14 to 13 points, the system's footnote size (c36c5d0)
- Long-pressing a message opens the system's own menu: it blurs, springs open against the message and follows the system appearance, instead of a card the transcript drew for itself (eda56ac)
- Its actions sit on one bar with Delete last in the system's red, rather than stacked under a header (eda56ac)
- That bar carries the actions and nothing else: the message's time, which used to sit above them, is gone (eda56ac)
- Copying from it confirms itself with a tap of feedback and a spoken Copied for VoiceOver, now that no row is left to flip into a checkmark (eda56ac)
- A memory entry holds up to 1000 characters instead of 400, so a stack, a set of constraints or how a project is laid out survives as one whole note instead of stopping mid-sentence (d5e7441)
- The memory editor counts characters as you type and stops at that ceiling with the count in orange, instead of shortening the entry on save (d5e7441)
- What's New is a real system sheet instead of a hand-drawn popup: it slides up with the system dim, corners, grabber and swipe-to-dismiss, and About opens the same sheet rather than a second card on its own window (a235388)
- Its notes scroll under a button that can no longer be pushed off screen, each highlight is marked rather than numbered, and at large text sizes the version line stacks instead of wrapping the date into three lines (a235388)
- The system's progress card can appear in the Dynamic Island while an answer is still streaming on screen, because the background job that keeps a locked run alive has to be requested while the app is in front (db57ab3)
- The catalogue that ships with the app is rebuilt from the current upstream data: 7,910 models across 210 providers, 4,892 of them with reasoning controls (85e9d4d)
- The app now makes one request of its own, the daily catalogue check: it sends nothing but the request for that file, and a check that finds nothing new costs no download (0720b70)
- The reasoning panel no longer prints a sentence under its chips: the request preview right below them already says what the request will carry, and the sentence was a second answer that could disagree with it (b7a1d72)
- The Model Data screen reports what the catalogue knows, when it last checked and what the last check changed, instead of naming which copy is in force or offering to drop the download (85e9d4d)
- The parameters, reasoning, memory and prompt row above the message field spaces itself by the width it has: tight on a narrow iPhone, roomier on a wide one, instead of one gap at every size (d578420)
- A reply stays covered by the system only once the app is really left, so a conversation watched to the end no longer grows a Dynamic Island card and its own done buzz on top of the answer (c46f07a)
- The reasoning level chips are all drawn at one height and one text size, so a strip no longer shows shorter, smaller chips standing beside taller ones (30c72d5)
- A row of reasoning chips stretches its chips to the edge of the sheet instead of cutting every chip to the same share, so the longest word keeps its full size and the row still fills the width (30c72d5)
- Refreshing a provider's models is now the way its list stays current: the sheet lists every model the endpoint returns, including the ones already saved, so the list can be narrowed on the same screen it is replaced from (1986e9a)
- Reasoning reads one catalog instead of three overlapping ones, so a model's levels, its switch and the field they travel on can no longer disagree (a9699ae)
- Reasoning levels are offered only when both the endpoint and the model are listed: an endpoint the app has never seen now shows Auto and Custom instead of levels copied from a similarly named cloud model (a9699ae)
- A model name is no longer trimmed to fit: a local client prefix or a runtime suffix such as -splash does not make an unknown model inherit a cloud model's levels (a9699ae)
- A model whose only control is a switch reads Off and On, instead of Off and High (a9699ae)
- A thinking level is written into the exact field the provider reads instead of one of eleven shapes the app had compiled in, so a model behind a relay or a reseller no longer gets a parameter nobody reads (565ba5f)
- A gateway that serves one model over Messages and the next over Responses now gets the fields that match the interface actually used, instead of the vendor's native spelling (565ba5f)
- Hand-written reasoning fields reach every protocol, not only the OpenAI-compatible one, so a model behind Messages or Responses can be steered by hand too (565ba5f)
- The levels offered for a model are the ones its endpoint publishes, so a host that accepts three of a model's five levels no longer shows five chips and fails on two of them (565ba5f)
- A reasoning setting that an endpoint cannot express is no longer sent as the lowest level it does accept, so asking for Off on a model that cannot stop thinking adds nothing instead of adding thinking (565ba5f)
- A relay on a sub-domain of a known host is recognised as that host, so a gateway reached at eu.openrouter.ai keeps its own thinking levels instead of falling back to the unknown-model default (565ba5f)
- A local port now names its engine, so Ollama on 11434 is sent the reasoning effort field it reads instead of a chat-template switch it ignores (565ba5f)
- oMLX is looked for on port 8000, which is where it actually listens, so a server on that port is no longer mistaken for the other engine that shares it (565ba5f)
- A reasoning panel for a model the app does not know no longer offers levels it cannot vouch for; it explains the situation and offers one control that opens the provider's own parameters with a fragment already filled in (6259168)
- The free-text entry next to the reasoning levels is gone: it collected one word for a field the app had guessed (6259168)
- The reasoning panel's empty state is called Omit instead of Default, because nothing is sent and the model decides, which the old word made look like a level the model had chosen (25a90a2)
- The reasoning panel shows the request it is about to make, so following the model, which sends nothing, no longer looks like Off, which sends an explicit stop (f736f22)
- Choosing the level a model uses by default no longer starts sending it: the model's own level is marked, and the choice stays at Default until a level is picked (f736f22)
- A model whose host offers only an on and off switch gets a panel with exactly Default and Off, instead of reading as one that cannot be steered (f736f22)
- A distinct local port identifies the engine behind an address, so a server on the vLLM port receives the switch vLLM reads instead of the generic one (f736f22)
- A custom parameter set now also reaches providers that speak the Anthropic or Responses API, not only the OpenAI-compatible ones, so a model the app cannot describe can still be steered by hand (f736f22)
- A switched-off button above the composer fades by the same amount whichever button it is, so the prompt button no longer looks switched on beside the others (40e7c68)
- A switched-off parameter dims its control rather than its explanation, so every row on the parameters page greys to one shade and the help text stays readable (40e7c68)
- The reasoning setting in a chat preset sits directly under the model it belongs to, because the model is what decides which levels exist and whether the control appears at all (395a679)
- The memory button above the composer says Memory instead of On or Off, so the brain glyph is not read as a second reasoning switch beside the head-with-brain one (395a679)
- The parameters panel's master switch reads Send parameters and lights the rows below it when it is on, instead of greying them out the moment it is switched on (395a679)
- The prompt button lights its name as well as its icon when a prompt is selected, so a chat that sends a template no longer looks like it sends none (0c498c7)
- The reasoning button brackets the marker for the model's own level, high (default), instead of chaining it onto the level with the same dot the row uses between controls, so the marker can no longer be read as a separate control (0bdf9af)
- Provider and model read as one name divided by a rule above the composer and by a slash (OpenRouter/anthropic/claude-sonnet-4) everywhere else, instead of sharing the dot the same row uses between its controls, so the provider no longer looks dimmer than the model it belongs to (cd6674c)
- Reasoning effort spans the same seven levels every current model uses (Off, Minimal, Low, Medium, High, XHigh, Max) instead of five, so the cheapest and the most expensive settings are reachable at all (200a9af)
- The reasoning picker only offers levels your model actually accepts, and it says so when a model always thinks: Claude Opus 5.5, Gemini 3 and GLM-5.3 no longer offer an Off that the provider would reject (200a9af)
- A level a model cannot take is raised to the nearest one it can rather than failing the request, so switching a preset to another model cannot turn a reply into an error (200a9af)
- Each provider now gets its thinking control in the shape it documents (OpenRouter's nested object, DeepSeek, Kimi and Z.ai's thinking switch, Qwen's enable_thinking, Together's enabled flag, a local server's chat template), and a provider the app has never seen gets the plain OpenAI field (200a9af)
- "Send no parameters" now covers the sampling fields only: the reasoning level has its own control and is no longer turned on or off by that switch (200a9af)
- Switching to another model keeps the reasoning level when the new model accepts it, and otherwise falls back to the model's own level instead of sending a different one behind your back (200a9af)
- The reasoning panel is a short sheet of tappable levels instead of a list behind a menu, so changing the level takes one tap (200a9af)
- The reasoning panel is one row of levels, and each level is the word the request actually carries: Low reads as low, High reads as high (200a9af)
- The stopped level reads as off everywhere, instead of none on the providers that spell it that way on the wire, so the row never reads as a fourth level beside low and high (200a9af)
- The reasoning panel no longer offers a separate "Follows the model" row: the level marked default is the one shown as chosen, since that is what the model would do on its own (200a9af)
- Picking a level leaves the panel open, so two levels can be compared in two taps; Done closes it (200a9af)
- The reasoning panel is one surface: it no longer shows a second, lighter band under the levels where the sheet's own background used to peek through (200a9af)
- The pill above the composer repeats the chip you chose, default marker included, instead of dropping it and reading like the tap had not registered (200a9af)
- "Custom" is offered only for a model the app's catalog does not know: anywhere else the listed levels are the whole answer, and a made-up word was only ever going to come back as an error (200a9af)
- Every generation parameter has its own switch, so a chat can send exactly the ones you want instead of all of them or none: the parameters panel keeps a switched-off row visible but greyed, and a master switch turns them all on or off at once (44b141e, 5b1a62a)
- Turning every parameter off keeps the values you tuned: the reset button that used to wipe them is gone, since the master switch already means send nothing (5b1a62a)
- The switch sits in the same place on every parameter row, and stop sequences and custom JSON have one too, so switching them off no longer needs an empty box (5b1a62a)
- The parameters panel says what it does: "Send no parameters" with "No parameters are sent. The model uses its own values", instead of four different phrases that all implied the app had invented defaults (1caec13, 382fa5c, 44b141e)
- The parameter and memory buttons are one glyph plus On or Off, with no extra words, so the row above the composer stays readable (382fa5c, 44b141e, bdb7ccb, 45f6573)
- The reasoning button states the level it is set to, and reads Default when nothing is pinned; Top P tells you it is ignored while Temperature is on (bdb7ccb)
- A chat preset now carries one set of parameters, applied whenever you pick it: the "use session parameters" option is gone, so a saved preset can no longer mean different things on different chats (8bf770d)
- The reasoning row no longer prints its own name twice (bdb7ccb)
- Chat preset cards stay in the order you arranged them: using a preset no longer moves it to the front, so the card you tapped stays under your finger (47c86d3)
- The reasoning panel answers one question: whether the app's catalogue knows the model. If it does, the model's own levels are drawn; if it does not, the strip is Auto and Custom, with no guessed level set in between (565ba5f)
- The reasoning levels wrap onto a second row when they do not fit, instead of shrinking until medium reads med (565ba5f)
- Add Provider lists every cloud vendor in one Cloud section, in a single order, instead of splitting them into international and Chinese groups (d21e28d)

### Fixed

- A gateway that turns a request away because it is momentarily full is asked twice more before the error is shown, so a busy model no longer ends the turn on a refusal that clears in a second (1c627d4)
- Opening the keyboard no longer sets off a paste banner: the composer asked the clipboard what it held in a way iOS reads as an actual paste, so the system announced one on every focus (3f27506)
- Scrolling, the typewriter and every animation now run at the full refresh rate of a ProMotion phone instead of being held at 60 frames a second, which is what made a fast flick through Settings read as dropped frames (8d06af8)
- A table that streams in keeps every column the finished answer has: a price inside a cell used to swallow the rest of its row, clipping the last column past the screen edge until the chat was reopened, and a settled table now adopts the paint a reopen would draw when the two differ (aa7b23e)
- The lines you are reading stay still while the answer above them grows, shrinks or swaps its cards: a structural update holds the part at the top of the screen in place instead of keeping the same scroll offset (a698ba0)
- Finishing an answer no longer taps twice when the system is carrying the run: the app's own completion haptic stands down while the system's task card is there to announce it (d01c86a)

- A long answer asked for while the app is open keeps running after the phone is locked again: the background job is requested while the app is still on screen, which is what the system requires, instead of on the way out (db57ab3)
- A model picked with a billing, routing or speed mode on its id now offers the reasoning levels of the model it is a mode of instead of reading as unknown: OpenRouter's batch and free variants, and inco's fast tier (edc5d5a, 4e43475)
- A saved level of Off on a model that cannot stop now reads as nothing sent, in the strip and in the pill, instead of highlighting the lowest level while the request carried nothing (6284df0)
- A gateway that serves two products on one address is told apart by the path you typed, so OpenCode Go's newer models are recognised: Kimi K3.1 Pro offers its own reasoning levels instead of Custom (85e9d4d)
- The reasoning panel re-reads the model's facts while it is open, so saving your own fields lights the Custom chip and shows them in the request preview at once, instead of only after closing and reopening the sheet (f4ab0b3)
- Asking for Off on a model that cannot stop thinking sends nothing, instead of sending its lowest level and making it think (a9699ae)
- A reasoning budget that cannot fit beside the reply is no longer sent, instead of a value larger than the remaining output window (a9699ae)
- Reasoning levels now follow the service that actually answers: OpenRouter's GLM-5.3 shows its low, high and max instead of being hidden behind Always on, and Gemini 3.8 no longer offers a level that service does not expose (4f569cc)
- A downloaded model is recognised under the name it was saved with, so a local file ending in -mlx or -gguf no longer looks like a model the app has never seen (4f569cc)
- The line under the reasoning levels names the fields of the API the provider is really reached over, not the one picked when the provider was created (4f569cc)
- A model whose id a gateway spells with dots (claude-opus-4.7) or tags with a price or freshness suffix is recognised instead of being treated as unknown, so its real levels appear (8a469df)
- Models that do not reason at all, such as llama, mistral and gemma, no longer offer reasoning levels: the app knows them and stays quiet instead of guessing (8a469df)
- A reasoning level on a local server is labelled by its rung (Off, Low, Medium, High) instead of repeating true on every chip, which made three different choices read as the same word (710337d)
- The line under the reasoning levels is the exact JSON object the request carries, nested entries included, instead of a rewritten key list, and it reads {} when nothing is sent (dfecf09)
- The reasoning levels share one row evenly across the screen instead of shrinking to their text and bunching at the left edge, and a long word only scales down when its own segment cannot hold it (629b658)
- The reasoning panel no longer carries a sentence under the levels: the chips name the words and the line at the bottom names the request, so only a model that needs a caveat still says anything there (ec0683c)
- The reasoning panel's caption is rewritten around the states it names: Omit sends nothing and lets the model decide, Off asks the provider to stop thinking, and the level marked (default) is the model's own (c5b5af1)
- The reasoning panel's caption disappears once a level is picked, since it describes the choice rather than the level, and the request line underneath already says what will be sent (748ee2b)
- Turning reasoning off no longer sends Qwen-only fields to every other provider, which some APIs refused outright and the rest quietly ignored (200a9af)
- Claude receives the thinking shape its generation requires: adaptive thinking with an effort level on 4.6 and newer, a token budget on 4.5 and older, and no disable request at all on the models that refuse one (200a9af)
- Claude's thinking summaries are requested explicitly, so the newest models show their reasoning instead of hiding it (200a9af)
- No reasoning level is sent until you pick one, so a fresh install no longer overrides every model's own default with Medium (200a9af)
- Choosing a reasoning level now sticks in a conversation you have not sent yet: the request already carried the new level while the panel and the pill above the composer kept showing the old one (200a9af)
- Max no longer vanishes on the models that document it: DeepSeek, Kimi and their neighbours received no reasoning field at all for a level the panel was offering (200a9af)
- The reasoning pill lights its level in the accent colour along with its icon, instead of tinting the glyph and leaving the level grey beside it (200a9af)
- Opening the parameters panel no longer changes the request: a look at it used to write temperature 1.0, top-p 1.0 and 4K max tokens into your settings (1caec13)
- Top-p is no longer sent next to temperature; the two are alternatives, and newer Claude models reject a request that carries both (1caec13)
- Bold text, headings and table headers in a prompt you sent stay white on the coloured bubble instead of turning near-black, with weight alone carrying the emphasis (783d7bb)
- A long prompt you sent keeps one height for the whole turn: it no longer moves, and no longer gains or drops its Show more button, when the reply starts or stops (ca924ae)
- A photo you sent keeps the size of its thumbnail for the whole turn, instead of growing when a tool call finishes and the conversation repaints (2f3825d)
- A bubble that holds only a photo shrink-wraps the thumbnail, instead of trailing a strip of empty bubble colour beside the picture (2f3825d)
- Renaming a prompt carries the new name into the chat presets and conversations that use it, so they no longer fall back to No Prompt (22d2cfb)
- Selecting a chat preset only scrolls the card row when that card is actually out of view, instead of sliding off to a card you never picked (47c86d3)
- A row of a few chat preset cards no longer has empty space after the last one, so it cannot be dragged or scrolled into nothing (47c86d3)
- A chat preset card picks up a new icon, and the selected card picks up its highlight, without waiting for another change to repaint the row (47c86d3)
- Saving hand-written reasoning fields no longer moves the level you chose: the fields stand in for it while they are on, and the strip greys instead of dropping the selection (565ba5f)
- Hand-written reasoning fields no longer rename the level chips: a body such as reasoning_effort abc turned the Low, Medium and High chips into three copies of the word abc (565ba5f)
- The box for writing reasoning fields opens empty instead of pre-filled with the fields the app would have sent for the current level, so the answer is the user's own (565ba5f)
- A saved reasoning word that is not one of the levels is no longer shown as the current value, because the strip has no chip that could mean it (565ba5f)
- The Auto chip is translated like everything around it: it used to stay English while the line above the composer switched language (565ba5f)
- Only one reasoning chip is lit at a time: saving hand-written fields after picking Max left Max tinted as well, so the strip showed two selections in two shades of blue (565ba5f)
- A model whose service the app knows but whose name it does not now names the level it sends instead of reading Omit, and the request line quotes the fields that really go out (565ba5f)
- An endpoint the app cannot place offers Omit whenever a level is saved, so a leftover level can be cleared at last (565ba5f)
- The hand-written fields are quoted in the request line when no level is chosen, instead of an empty object that looked like nothing was sent (565ba5f)
- A model that always reasons says that a saved level is not sent, instead of leaving it unused without a word (565ba5f)
- The line above the quoted request says what it is, so an empty object no longer reads as an error placeholder (565ba5f)
- A chat preset's reasoning panel no longer shows a Custom request parameters button that did nothing when tapped (565ba5f)
- A level in the reasoning panel is announced as selected to VoiceOver (565ba5f)
- oMLX fills in the address it actually listens on, port 8000, instead of 8080 (d21e28d)

### Removed

- Regenerate is gone from the menu on your own message: editing the prompt and sending it again is the same thing with one keystroke more, and a fourth row there was not worth the shortcut (43225ad)
- Thinking levels are no longer offered for local and self-hosted models: they are drawn only for cloud endpoints the app can identify, and everything else answers Auto and Custom (a9699ae)
- The shortcut from the reasoning panel into the provider's own parameters is gone; hand-written fields are edited in the panel itself (565ba5f)
- Azure is no longer offered as a built-in provider, because its address needs a resource name and cannot be reached with one fixed address (d21e28d)

## [1.1.6] - 2026-10-22

<!-- build 49 | since 1.1.5 (bbe61ef) | bbe61ef..d565aef | 35 commits -->

### Changed

- Text that contains bold, lists, tables or formulas now streams in with the same steady, softly fading typewriter as plain paragraphs, instead of arriving in small bursts with no fade (2662e77)
- A completion notification waits until the answer, its AI title and any new memory are all saved, so it no longer arrives while the Lock Screen card still says it is finishing (44148aa)
- Reply text is drawn with the same glyph weight as the rest of the app, so Chinese prose no longer looks washed out next to the composer (4b13743)
- Formulas sit at body size and write their Chinese words in the same sans font as the surrounding sentence, instead of a larger serif face (4b13743)
- Reply text is a shade lighter, and bold text in a paragraph now stands out by weight and ink instead of looking like a second typeface (ec4c3f3)
- Headings inside a reply step 22 / 20 / 18, so a section label can no longer look lighter than bold text in the sentence above it (ec4c3f3)
- Exported HTML and PDF always use the light palette, so exporting from a dark-mode device no longer produces a dark page (a3e297c)
- The exported document's title no longer uses a synthesised bold that smeared Chinese strokes (a3e297c)
- A finished background run announces itself once: the Lock Screen card plays the completion, and the notification that keeps the record no longer lights up the screen or makes a sound on top of it (44148aa)

### Fixed

- A reply that follows a heading no longer draws its first words at heading size, and any such slip now corrects itself within a fraction of a second instead of waiting for the conversation to be reopened (ad617ca)

- An answer that is still being written no longer flickers when a reasoning block, its text, and a tool call are all on screen (035abe5)
- A DeepSeek V4 tool round keeps going instead of stopping on an error asking for its reasoning to be passed back, including the rounds where the model thought nothing at all (0ded512)
- A second message in a DeepSeek V4 conversation with tools no longer gets the same rejection, because the earlier turns keep their thinking (0ded512)
- The close button on the setup guide and on the chat preset suggestion now dismisses the card instead of leaving it on screen (5185682)
- A reasoning card that is expanded while it streams no longer opens with a blank line, matching what the same card looks like after reopening the conversation (a4174d8)
- A table that is still arriving keeps every row it has shown, instead of settling with the header and losing the rows that were mid-paint (7ef513f)
- A long background run's card keeps its progress climbing through slow tool calls instead of freezing on one percentage, which made iOS treat the job as stalled and end it (2a85e17)
- An interrupted background run saves its whole turn before iOS suspends the app, so the conversation no longer comes back mid-write (2a85e17)
- A conversation opened from a notification keeps its jump-to-bottom button wherever you leave it, instead of showing it only above a point in the middle of the chat (6684d3f)

## [1.1.5] - 2026-10-20

<!-- build 48 | since 1.1.4 (e87ee13) | e87ee13..bbe61ef | 6 commits -->

### New Features

- Long chats and tool calls keep running after you leave the app on iOS 26, with progress on the Lock Screen and in the Dynamic Island (2bad883)
- An opt-in notification when a response finishes while you are away, and tapping it opens the conversation that finished (2bad883)

### Changed

- AI titles and long-term memory settle inside the same background run as the answer, so the conversation is fully updated when you return (2bad883)
- The composer keeps a separate parameters pill beside the reasoning pill, showing only sampling values that differ from the defaults (27c9ee4)

### Fixed

- Background tool runs keep their provider credential while the screen is locked, instead of failing the next model round with a 401 (2bad883)
- A model that stops after its tools without writing a final answer now offers Continue instead of ending silently (2bad883)
- The background task card switches to Done together with its completion icon, instead of still saying it is finishing (2bad883)
- The jump-to-bottom button returns as soon as a background reply settles, without reopening the conversation (2bad883)

## [1.1.4] - 2026-10-19

<!-- build 47 | since 1.1.3 (2317018) | 2317018..e87ee13 | 38 commits -->

### New Features

- Long-term memory about the user, a Pro feature (d5d1924)
- Retry a failed tool call in place, narrated on the card (5945888)

### Added

- Memory pill in the composer, folded in with the two parameter pills (528eaa1)
- Settings split into Chat and Tools by what each row changes (7c7207d)
- What's New scrolls on into the previous releases, and About reopens the card on demand (58989f7, bd33c57)

### Changed

- Tool calls in one round run concurrently instead of in a queue (c3cc621)
- Steady fractional typewriter reveal with closed-loop fade-in spans (9a47f30)
- A user bubble's text and pictures share one collapsed height (eb5cf0f)
- The history drawer list is grouped in the cache, not in the body (e079dc8)
- About names Memory and Presets in its tagline, with wording aligned to the website (87ad8d1)
- About shows its version and build line in English in every language (e87ee13)

### Fixed

- A finishing stream no longer disarms Stop (2ed4188)
- The selected preset now means what it says (81c6890)
- Memory deletion reads and lands correctly, and the Memory row is locked for non-Pro users (17bb4e0, 51a010c)
- A translation that matches the English key is kept (5ef6c9f)
- The history drawer snapshot stays in step with title summaries (a27db45)
- Pro opens from the free-limit alert (d901dca)
- The reasoning pill glyph has real weight (9dc848e)
- A dark shadow no longer flashes over Settings on a sheet swipe (9b4c32a)
- The theme row keeps its scroll when picking a theme (6ede5ef)
- The `succeeded on attempt N` tool subtitle is gone (089cae2)
- Closing Settings no longer flashes the page black for a frame before the chat comes back (4817e25)

### Removed

- Built-in prompt templates and their localization entries (a5c9908, 2103f48)

## [1.1.3] - 2026-10-14

<!-- build 46 | since 1.1.2 (0e430ec) | 0e430ec..2317018 | 12 commits -->

### Changed

- Custom Headers support the `{session_id}` and `{model_id}` placeholders, with OpenCode and LiteLLM examples, and the per-conversation session header is sent as `x-opencode-session` (81360ea, c5ed87b)
- OpenCode presets are gone from the provider picker; those gateways are added by hand with their base URL (2e396ec)

### Fixed

- OpenCode gateways (Go and Zen) work end to end: each model is routed to the protocol it expects (e8fc1cc)
- Gemini providers pointed at a path that does not exist, so chat and model listing both failed; they now use Gemini's OpenAI-compatible surface, and providers you already saved correct themselves (6b19adb)
- Provider edits apply immediately: the request is rebuilt from the live provider before every send, regenerate, edit, and title (a3d5867)
- Jump-to-bottom stays available while generating, and no longer appears for short replies that already fit on screen (a884064, d900e5b)
- Pinned messages hold still when reasoning or tool cards expand and while the reply streams (7b62394)
- A card collapse tap no longer reads as dead while reasoning is painting (cbc5eaa)
- Removing a Custom Header row no longer crashes (c5ed87b)

## [1.1.2] - 2026-09-21

<!-- build 45 | since 1.1.1 (1d5ea7b) | 1d5ea7b..0e430ec | 25 commits -->

### New Features

- Full-resolution attachments: tapping a photo opens the original image, not just the compressed preview (4972510)

### Changed

- About lists Discord and X under Support, with wording aligned to the website (6970ab2)
- A What's New card appears once after each marketing-version upgrade (c0675f7, 5a43d94)
- The history drawer reopens near the conversation you just selected (44210d6)

### Fixed

- Failed requests show the server or gateway error instead of an empty bubble (7df4950)

## [1.1.1] - 2026-09-15

<!-- build 44 | since 1.0.9 (fb836f0) | fb836f0..1d5ea7b | 37 commits -->

### New Features

- Composer auto-grows with wrapped text, expands into a full-screen editor, and submits with the keyboard Send key (0e5af1a, 54a1fef, 66342cc)
- Copy control on expanded reasoning and tool cards; tool copy includes arguments and result (29a92c1)

### Added

- Just-captured photo shortcut at the top of the plus menu (1c7f39b)

### Changed

- The expanded editor sits flush above the keyboard, with no blank gap and no dark strip above the keyboard (0e8194d)
- Composer is one floating card without the soft-mask top lip (7464fdc)
- Transcript typography is lighter: headings and emphasis use softer font weights (413dd3d)

### Fixed

- The pinned bubble stays put when reasoning or tool cards expand and collapse, including after pin exhaustion (d2e9019)
- The pinned bubble stays put while the reply streams (7a8c1d7)
- Session titles no longer jank chat scrolling; short titles stay centered, long ones scroll horizontally, and full headline size is kept (57a60e4, 7a8c1d7)
- Fewer blank flashes when switching appearance or dismissing Settings (a7fbbfc)
- Photo-library picks appear in the composer immediately (48c2b9b)
- Empty-state preset clearance stays stable as the keyboard and composer grow (5b05c5b)
- The history drawer settings gear is nudged toward the trailing edge (a6d5e49)

## [1.0.9] - 2026-08-27

<!-- build 41 | since 1.0.8 (0a98ba4) | 0a98ba4..fb836f0 | 91 commits -->

### New Features

- Hamburger menu with a slide-out history drawer: open your chats with a single swipe from the left edge or the top-left icon; Settings moved into the drawer behind a dimmed backdrop (8b29ead, 2963b47, 5720db0, 8dac8e2)
- Long-press context menu on your own messages, with Edit, Copy, and Delete; delete confirms in a centered dialog
- Tool call cards show the size of the returned result next to the call duration, and show both the original and sent sizes when a result is trimmed
- Advanced reasoning options: XHigh and a free-text custom reasoning effort, and Off now correctly disables reasoning for each provider (fced6fe)

### Changed

- Tool Result Limit default raised to 20,000 characters, and Max Tokens default raised to 20,480 (f9effe1)
- Keyboard, composer, and page are lifted by a single animation block instead of a multi-phase state machine (b09eda5, 470fef8, 4812764, dcb6ac2)
- A fixed header replaces the native navigation bar, removing the iOS 17/18 title-bar flash (ecffd83)

### Fixed

- Third-party keyboards settle at the correct bottom position in one smooth motion on cold start, warm re-show, and first show (24463fd, 5e3a3ed, 019dc91)
- The sent bubble lands at the top of the chat in one paint instead of flashing at the bottom (69c48a7)
- Jump-to-bottom eases in smoothly: long jumps wait for off-screen tiles to rasterize first, and per-frame scroll reads are gone (8a55bd9)
- Copy feedback and message actions are restored after a stream finishes (2374f13, f894f71)

## [1.0.8] - 2026-08-16

<!-- build 35 | since 1.0.7 (cd8ac78) | cd8ac78..0a98ba4 | 52 commits -->

### New Features

- Chat themes: ready-made presets with live preview, your bubbles and the navigation bar following the same palette, and an accent toggle for the user bubble (d1ca481, 5226d84, 6fccbbb)
- Multi-select photos from the photo library in one picker flow (fc6ccf1)
- Backup & Restore: export a versioned JSON backup with per-category selection, and restore merges by upserting on id or name without deleting anything; API keys and custom headers are never exported (0f50c4d)

### Added

- Tool result truncation: oversized results are trimmed head and tail before being sent to the model, under a configurable character limit, while the stored message keeps the full result (9ac080a)
- Tool result size readout on tool cards, with Settings switches for truncation and for the readout
- MCP: the session id is echoed for stateful streamable HTTP servers (89db616), tool schemas are normalized so strict models accept them (d33cb51), and tool picker pages follow the chat theme (d74cace)

### Changed

- Keyboard push-up: the live tip is pushed above the keyboard with a sync-animated bottom pad that survives shrink and scroll (0ed2be9, 3082305)

### Fixed

- Replies no longer stutter as they settle: the history-drawer query is unmounted while closed and the idle drawer prewarm is gone (50e328f, cd485aa)
- Share sheets present from the key window on iOS 26+, so they appear over Settings immediately instead of after the page closes (ef45069)
- Starter cards lift above the keyboard on an empty new chat (01ef08d)
- Third-party keyboards push correctly on their first show (07f242e)

### Removed

- The cumulative `ctx N` footer chip was prototyped and dropped before release, because a request's `input_tokens` already equals the context-window usage at that point (9b4297f)

## [1.0.7] - 2026-08-06

### New Features

- The conversation you were in is restored after a cold start or process restart, and returning from a long background session shows fewer empty transcript screens (d746651)

### Changed

- Tool calls show arguments while they stream, arguments and results are pretty-printed as JSON, expanding cards no longer reflows width, and user and assistant footers share one action gap (b7fcd73, 6f79501)
- Settings runs in its own window so the chat WebView leaves the compositor during inertial scroll (1ba1756)
- Streaming reveal is block-stable: closed blocks are immutable, reasoning drains before the body advances, and an open code fence is highlighted once on commit (4f24c04, 4ef4b13, 6c424f7, 435fcd6)

### Fixed

- The pinned bubble holds its position while it streams and while reasoning or tool cards expand, without fighting a user pan (4668a86, 652b21e, 54de7f2, a13a2b1)
- At-bottom detection is restored with KVO on `contentOffset`, `contentSize`, and `bounds` after the preference-key path broke (b57b449)
- Jump-to-bottom works again on iPad: animated jumps use a JS smooth scroll, and a jump falls back to JS when the native content range looks viewport tall (11aae4e)
- Reasoning and tool icons render again on iOS 17 WKWebView, where luminance masks come out empty (68e382e)
- The typewriter no longer dumps its text on remount, and the mid-drag settle hitch, blank code fences, and headings reparsed mid-sentence are fixed (4ef4b13, 9afb048, 84791fc, f502124)
- Settings present and dismiss flashes and theme sync on dismiss on iOS 17/18 (7a2cc27, de576b3)
- The jump-to-bottom control no longer flashes white after status-bar layout jumps (c1f7266)

## [1.0.6] - 2026-07-17

### New Features

- Single-webview transcript: one view owns scrolling, Markdown, KaTeX, and highlight.js, which cuts scroll-time CPU and compositor churn
- Waterfall streaming engine: tokens are coalesced into a tail buffer and revealed sequentially, reasoning drains before the body advances, closed blocks are immutable, and only the trailing open fragment is repainted
- Prompt caching keeps more of the conversation reusable, so Time to First Token drops sharply after the first message of a session
- One unified Reasoning effort setting, shared by Settings and Chat Presets

### Changed

- Reasoning and tool sections are calmer: unified card chrome, duration badges, and collapse and expand that no longer move the text
- Export gains a footer brand, unified datetimes, and dark code-block styling
- iPhone is locked to portrait, and the iPad layout holds up after rotation

### Fixed

- Chat Preset selection and deselection, including restore when starting a new chat or switching sessions
- Non-standard `prompt_cache_key` and the `ContextManager` path are gone from request serialization (2738d61, f6b4d30)
