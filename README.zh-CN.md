<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/icon-dark.png">
    <img src="docs/brand/icon.png" width="104" height="104" alt="BayesChat 应用图标">
  </picture>
</p>

<h1 align="center">BayesChat</h1>

<p align="center"><b>私密的 iOS AI 对话：自带 API Key、MCP、记忆与预设 —— 全部在你的设备上完成。</b></p>

<p align="center">
  <img src="docs/badges/ios.svg" alt="iOS 17 及以上">
  <img src="docs/badges/device.svg" alt="可在 iPhone 与 iPad 上运行">
  <img src="docs/badges/languages.svg" alt="22 种语言">
  <img src="docs/badges/pro.svg" alt="Pro 为一次性 14.99 美元购买">
  <img src="docs/badges/version.svg" alt="版本 1.1.7，构建号 55">
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6777948055"><img src="docs/brand/app-store.svg" height="40" alt="从 App Store 下载"></a>
  &nbsp;&nbsp;
  <a href="https://bayeschat.xyz"><img src="docs/badges/website.svg" height="40" alt="bayeschat.xyz"></a>
  &nbsp;&nbsp;
  <a href="https://discord.com/invite/6sQVmYzUaP"><img src="docs/badges/discord.svg" height="40" alt="加入 Discord"></a>
  &nbsp;&nbsp;
  <a href="https://x.com/bayeschat"><img src="docs/badges/x.svg" height="40" alt="在 X 上关注 @bayeschat"></a>
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6777948055">
    <img src="docs/brand/hero-3x2.webp" width="860" height="573" alt="BayesChat 在 iPhone、折叠的 iPhone Duo 与 iPad 上：金门大桥的照片回答与两次 MCP 工具调用、对话预设选择器，以及 iPad 对话列表旁的巴塔哥尼亚对话">
  </a>
</p>

<p align="center">
  <a href="https://fan3cn.github.io/bayeschat/"><img src="docs/badges/demo.svg" height="40" alt="观看演示"></a>
</p>

<p align="center"><sub>88 秒，浏览器里实时播放。没有视频文件，无需下载。</sub></p>

<p align="center">
  <a href="docs/"><code>文档</code></a> &nbsp;
  <a href="#截图"><code>截图</code></a> &nbsp;
  <a href="FEATURES.md"><code>全部功能</code></a> &nbsp;
  <a href="WHATS_NEW.md"><code>更新说明</code></a> &nbsp;
  <a href="PROVIDERS.md"><code>服务商</code></a> &nbsp;
  <a href="#支持"><code>支持</code></a> &nbsp;
  <a href="README.md"><code>English</code></a>
</p>

**BayesChat 官方仓库** —— 发布动态、文档、全部功能以及每个版本的更新说明。

**服务商可以从这个仓库列进 BayesChat。** 内置服务商列表是一份公开目录：只要你的接口讲 OpenAI Chat Completions 或 Anthropic Messages，一个 PR 就能把它加进 App 的 *Choose Provider* 列表 —— 不用发版、不用改代码。规则和提交步骤见 [`PROVIDERS.md`](PROVIDERS.md)（需要 BayesChat 1.1.7 或更高版本）。

---

## 截图

<p align="center">
  <img src="docs/screenshots/iphone-02-calendar.webp" width="240" alt="iPhone 上的对话列出本周日程表格，下方是 Change in Calendar? 确认面板：把 Team building 移到 12 月 17 日周四，带纠正输入框与 Don't change / Proceed 两个按钮">
  <img src="docs/screenshots/iphone-03-asks-first.webp" width="240" alt="iPhone 上的 ask_user 表单，三个问题——哪个周四、全天还是设时间、放哪个日历——每题带选项胶囊和 Skip，上方是两步工具调用轨迹">
  <img src="docs/screenshots/iphone-04-cited-answer.webp" width="240" alt="iPhone 上关于汉莎登机行李规则的联网搜索结果：带编号引用的回答，下方 Sources 面板列出三条 lufthansa.com 来源">
</p>

<p align="center">
  <img src="docs/screenshots/iphone-05-any-model.webp" width="240" alt="iPhone 上的 Choose Provider 面板：OpenAI Compatible、OpenAI、Anthropic、Google Gemini、OpenRouter、Mistral、xAI、Groq、DeepSeek、Together AI 与 Fireworks AI，各自带着自己的接口地址">
  <img src="docs/screenshots/iphone-06-chat-preset.webp" width="240" alt="iPhone 上的新建对话界面：Daily Talk、Stock Analyst、Email Polish、Fact Check 预设胶囊，下方是引导问题，输入框已切到 Stock Analyst 与 auto/deepseek-v4-pro">
  <img src="docs/screenshots/iphone-07-memory.webp" width="240" alt="两张 iPhone 画面：贷款回答上方浮现 Remembered 胶囊，以及记忆列表页——Enable Memory 已开启，两条标记为 Yours 的记忆，已用 2/100">
</p>

<p align="center">
  <img src="docs/screenshots/iphone-08-background.webp" width="240" alt="iOS 锁屏，BayesChat 仍在后台工作：灵动岛与下方 Live Activity 卡片都显示仍在运行的回复">
  <img src="docs/screenshots/iphone-09-controls.webp" width="240" alt="两张 iPhone 参数界面：Auto、Off、Low、High、Max 五档推理强度，以及含温度、Top P 与参数开关的会话参数页">
  <img src="docs/screenshots/iphone-10-rendering.webp" width="240" alt="iPhone 上流式输出的回答：LaTeX 独立公式、加粗小标题、要点列表，回复下方显示 83.8 tok/s">
</p>

---

## BYOK：任意服务商，本地或云端都行

把 BayesChat 指向你已经在付费的服务上，并在一个地方统一管理它们。
没有任何东西是写死的 —— 只要接口讲的是受支持的协议，它就能用。

- **OpenAI**（Chat Completions 与 Responses API）、**Anthropic**（Messages）、
  **Google Gemini**、**OpenRouter**，以及任何 **OpenAI 兼容** 接口
- **自定义 Base URL**，协议会根据你粘贴的地址自动识别
- **本地运行时** —— Ollama、LM Studio、llama.cpp server —— 并原生支持 Ollama 的
  `keep_alive`，让模型在多轮对话之间保持热启动
- **每个服务商可单独配置请求头**，支持 `{session_id}` 与 `{model_id}` 占位符。
  正因如此，多协议网关才真正可用：把服务商指向 OpenCode Go
  （`https://opencode.ai/zen/go/v1`）或 OpenCode Zen（`https://opencode.ai/zen/v1`），
  只需添加一次 `x-opencode-session: {session_id}`，每次对话就会获得独立且稳定的
  会话 ID。此时网关上的每个模型都会路由到它真正支持的协议 —— Chat Completions、
  Anthropic Messages 或 OpenAI Responses —— 而不是把一种传输格式强行套用到整个接口上。
- **实时模型列表** —— 模型选择器展示的是你的 Key 真正能调用的模型，而不是一张写死的表
- Key 保存在**钥匙串（Keychain）**中，绝不落到明文文件里

## 把你的服务商加进来

*Choose Provider* 里的列表是一份公开目录，不是写死在 App 里的：一个 PR 加一行
（和一张图标），就能到达已经装了 App 的用户 —— 不需要发版。

- [`PROVIDERS.md`](PROVIDERS.md) 是契约：文件格式、图标要求，以及哪些东西没法用数据表达。
- 提 PR 前跑 `node scripts/check-providers.mjs`，CI 会跑同一套检查。
- 需要 **BayesChat 1.1.7 或更高版本**。更旧的版本自带一份列表、从不下载，
  因此看不到后来新增的服务商。

[去提 PR →](https://github.com/fan3cn/bayeschat/compare)

## MCP：把你的 AI 接入真实世界

大多数 MCP 工具止步于桌面端。BayesChat 通过 **Streamable HTTP** 连接**远程 MCP 服务器**，
并在对话中直接执行它们的工具。

- 添加服务器，选择 **Bearer Token** 或**自定义请求头**，然后点击 **Validate &
  Fetch Tools** —— 你会看到连接成功，并取回工具列表
- **逐个开关工具**，一个服务器可以暴露二十个工具，而模型只拿到你需要的三个
- 每次调用都会**内联展示**参数、延迟、token 增量与结果 —— 可展开、可复制、可取消
- 同一轮内**并发调用**而非排队，失败时**原地重试**，并在模型调用工具后未给出最终回答时
  提示 **Continue**
- 过长的工具输出会被智能截断，而不是把上下文撑爆

> iOS 无法创建子进程，因此**基于 stdio 的服务器不适用**。远程 HTTP 服务器可以 ——
> 这正是整套设计的前提。

## 对话预设：一键切换整套配置

预设不是一段保存下来的提示词，而是某一类任务的完整配置，一键即可切换。

- **把提示词、模型、参数、记忆与工具保存为一个可复用预设，再用一次点击切换预设** ——
  从「翻译」切到「研究」，会同时换掉上面的一切，而不只是提示词的措辞
- 提示词变量如 `{{current_date}}`、`{{current_time}}`、`{{current_weekday}}`、
  `{{current_datetime}}`、`{{timezone}}` 和 `{{model_id}}` 会在发送时求值
- 预设既可以继承全局参数，也可以逐项覆盖
- 每个预设都有独立的图标与描述，其中一个可设为默认
- 输入框只显示与默认值不同的参数，因此调校过的预设一眼就能看出不同

## 记忆：AI 跨对话记住你

记忆不是一个悄悄改写你提示词的黑盒。

- 从对话中学习，然后**在明确的容量与保护规则下合并**，而不是无脑追加
- 每一条记忆都**可见、可编辑、可删除** —— 你可以修正它记错的内容，或只删掉一条事实而
  不必清空全部
- 在输入框中以**药丸标签**显示，让你随时知道本次对话是否启用了记忆
- **在同一次运行内落定**，因此回复结束也就意味着记忆已经写完

## 后台任务：离开应用，也不会中断

长时间的回答与多步工具调用在**把应用切到后台之后仍会继续运行**，进度显示在
**锁定屏幕与灵动岛**上 —— 并且可以直接取消。

- 基于 iOS 26 的持续处理（continued processing）API 构建，网络连接保持活跃而不会被挂起
- **实时活动（Live Activity）**展示正在运行的内容与进度
- 完成时可**选择接收通知**，点击通知会打开刚完成的那段对话
- 对话标题与记忆更新**在同一次后台运行内完成**，回来时不会看到写了一半的内容
- 在较旧的 iOS 版本上，应用回退到普通的后台宽限期行为

## 内置工具：十六个，不要密钥也不要服务器

MCP 是你自己带来的工具。这十六个是应用里本来就有的 —— **无需 API 密钥、无需
添加服务器、无需账号**，按家族在同一个选择器里开关，因此两类工具可以在同一
段对话里同时运行。

- **网页搜索**先问 Exa，Bing 与 DuckDuckGo 排在它后面。Exa 的接口不需要密钥，
  返回的是页面里的整段原文，而不是结果列表替你挑出的那一条摘要
- **读取网页**打开搜索结果提到的、或你自己链接的页面，读的是人眼看到的正文，
  PDF 则在设备本地读取。很长的页面分段读取，回答不会只停在第一屏
- **向你提问**让模型在回答中途停下，弹出最多四个问题 —— 可以选选项，也可以
  自己填 —— 然后拿着你的选择在同一轮里继续
- **日历**与**提醒事项**读取这台 iPhone 自己的日程、列表与到期事项，也可以写入：
  写入前会有一张卡片展示这条日程或任务、它的时间、所属列表与账号
- **位置**、**地点**与**行程时间**用这台手机自己的地图数据回答，所以「到机场要多
  久」会得到一个真实的时长与距离
- 设置里有一条统一的写入策略：每次都问、只在删除前问，或者不问直接写

> **只有网页搜索与读取网页这两个会离开设备。**日历、提醒事项、位置、地点、
> 行程时间与向你提问都只读这台 iPhone，不往任何地方发送内容。本机读不了的页
> 面可以交给 Exa，但那个开关**在你打开之前是关着的**。

## 引用来源：回答会说出它用了哪个页面

凡是依托网络的回答，都会一句一句地说明依据。

- 凡是依托某个页面成立的句子后面都有一个小编号，回答下面那一行列出读过的每个
  页面 —— 站点的首字母、它的标题，以及一句话说明它讲了什么
- **点编号就打开那个页面**，点下面那一行则按回答引用的顺序列出全部页面，所以
  句子里的编号和列表里的编号指的是同一个页面
- 它适用于**任何会返回网页的工具**，而不只是被声明为搜索引擎的那一个：Exa、
  Tavily、Brave、AnySearch，以及你以后添加的服务器，都用同样的方式报告页面
- **模型凭记忆写出的地址永远不会被标注** —— 一个句子可以没有编号，但绝不会被
  安上一个指向回答从未读过的地方的编号
- 设置 › 聊天里有一个开关控制这些标记，两种状态下存储都一样：无论是否显示，
  来源都会被记录下来

## Compact：折叠一段长对话，而不是丢掉它

上下文会满。Compact 是「重新开始一段对话」之外的答案。

- **加号菜单里的 Compact** 把对话折成一份摘要，并在原处留一条分隔线，写明这次
  折叠省了多少 —— 比如 123K 折成 22K
- 摘要作为**独立的一块放在你的提示前面**发送，切点之后的内容原样发送
- 它**只在你要求时才运行**，绝不会自动执行，也不会在回答进行中执行
- 长期进行的线程能保住开头、做出过的决定与工作的形状，而不是一段几个月的对话
  被模型忘掉中间一段

## iCloud 同步与备份：你的密钥与对话，在你的设备上

两个开关，不开就一直不传，而且两者都把数据留在你自己拥有的账号里，而不是我们
运营的某个服务器。

- **密钥同步**把你填过的服务商密钥与 MCP 令牌，通过 iCloud 钥匙串带到用同一个
  Apple ID 登录的其他设备上。关掉它会**把 iCloud 里那份共享副本取回来删除**，
  而不是留在那里
- 备份是**你自己 iCloud 云盘里的一个加密文件**，每台设备一份，内含对话、全分
  辨率的照片与设置
- 它默认锁定到你的 iCloud 钥匙串，因此在你自己的设备上**无需密码**就能打开；
  手动导出则可以改用密码保护，这样在任何地方都能打开
- 文件在**被信任之前会逐项校验**，恢复页面会先告诉你它是什么时候、在哪台设备
  上拍的、里面有什么，然后才替换任何东西 —— 合并还是整体替换由你选
- 恢复**不设门槛**：试用期间写的、或者套餐到期之后写的备份仍然可以恢复，因为
  那个文件是你的数据

## 智能标题：按整段对话命名，而不是按第一句提问

- 标题在**对话安静下来之后**才出现，所以它描述的是话题最终落在哪里，而不是开启
  它的那个问题
- 命名读取的是**按预算切好的一段内容** —— 你的第一条消息、一份摘要与你最近的几
  条 —— 因此长对话与短对话的命名开销一样
- 它用**你自己选的模型**运行，在「自动总结标题」开关下面设置一次即可，即使回
  答是另一家服务商给出的也照样用它
- 在历史列表里**长按一段对话**可以自己起名，或者立刻要一个总结式标题；**你自己
  起的名字永远不会被再次改写**

## 隐私：你的数据留在你的设备上

这是可以被验证的产品承诺，而不只是说说而已。

- **无需账号、无需注册、无需身份** —— 没有登录这回事
- 请求只会发往两类主机：你配置的服务商接口，以及你添加的 MCP 服务器。别无其他
- 对话、预设与记忆**都存储在本地设备上**
- API Key 与 MCP 凭据保存在**钥匙串**中
- **没有追踪、没有分析 SDK、没有第三方遥测** —— 应用的隐私清单声明不收集任何数据类型，
  也没有任何追踪域名
- 导出与备份你的数据，随时带走，不必征求任何人同意

---

## 其他功能

| **功能**    | **说明**                                                                                                            |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| **推理与工具** | `<thinking>` 标签以及 `reasoning` / `thinking` 字段会被解析为独立的可折叠区块；工具调用可展开查看参数、延迟、token 增量与 JSON 结果 —— 两者都可复制             |
| **参数**    | 温度 · Top P · Top K · Min P · 最大 token · 推理强度（低 / 中 / 高）· 惩罚项 · 随机种子 · 停止序列 · 原始服务商 JSON —— 服务商暴露的每个旋钮都在这里，不需要配置文件 |
| **渲染**    | Markdown、KaTeX 公式、语法高亮代码与表格共用一个对话记录界面，且只重绘正在流式输出的部分 —— 长回答依然流畅，并支持打字机式呈现与更轻的排版                                    |
| **附件**    | 图片、PDF 与文本文件 —— PDF 会被读入提示词作为文本，图片则以原始分辨率打开                                                                       |
| **用量**    | 每条回复下方实时显示 `tok/s`、延迟以及输入 / 输出 token 数量                                                                           |
| **输入框**   | 随文本自动增高，可展开为全屏编辑器，用键盘的发送键提交；上面那一行只放上下文圆环与聊天预设，参数 / 推理 / 记忆 / 提示折进一个箭头后面 |
| **提示词模板** | 可复用的系统提示词，从输入框直接选用，不必每次重新输入                                                                                       |
| **工作轨迹** | 一轮里的思考与工具调用折成一行，不管中间绕了几轮，写着想了多久、调了几次工具；展开是每个调用和它的结果 |
| **会话统计** | 输入框上方的圆环打开这一窗口的账目：上下文怎么分给系统提示、工具定义与你的消息，缓存命中率、首字等待与回复速度 |
| **上下文窗口** | 每个模型都带着自己的窗口，按数字填写，六个预设一键可选；不管它时依次取自厂商模型列表、models.dev，最后 128K，你自己填的值不会被刷新覆盖 |
| **开场问题** | 预设可以带上最常被问到的问题；它们排在空对话下面，点一下是填进输入框，不是直接发送 |
| **按预设归档** | 一个对话归在它首条消息所用预设的名下，之后编辑预设不会让它挪窝，列表也可按某个预设过滤 |
| **错误卡片** | 一轮失败时只出现一张卡片，写着原因与唯一能修它那一步；连接断开立刻失败，限流与 5xx 自己等着重试 |
| **消息操作**  | 编辑与重新生成回复，长按任意消息可编辑 / 复制 / 删除，也可置顶，让它在推理与工具卡片展开时保持不动                                                              |
| **清空上下文** | 在同一段对话中开启全新上下文 —— 早期消息仍留在记录里，只有后续内容会发送给模型                                                                         |
| **导航**    | 从左边缘滑出的历史记录抽屉，只在需要时才出现的回到底部按钮                                                                                     |
| **搜索与收藏** | 按标题、副标题或首条消息搜索对话；给常用对话加星，它们会置顶分组显示在抽屉里                                                                            |
| **导出**    | 批量导出为 Markdown、HTML 或 PDF（zip），也可从单个对话底部直接分享                                                                      |
| **备份与恢复** | 手动导出是一个纯 JSON 文件，按类别分类，可在应用内恢复 —— API Key 与自定义请求头永远不会包含在内 |
| **外观** | 浅色与深色模式，六种对话记录主题（含 sepia），12–21pt 的字号滑杆与十种强调色 |
| **本地化**   | **22 种语言**，包含简体中文与繁体中文                                                                                            |
| **引导**    | 一份从安装到第一个答案的上手指南，以及每次更新后的「新功能」卡片                                                                                  |

## 要求与限制

- **iOS / iPadOS 17 或更高版本。** 后台持续运行与实时活动需要 **iOS 26**。
- **仅支持远程 MCP 服务器。** iOS 无法创建本地进程，因此 `stdio` 服务器不受任何 iOS 客户端
  支持 —— 包括本应用。
- 思考由模型完成。BayesChat 不代你转发、不转售，也不会路由你的请求。

## 支持

- **缺陷与问题：** [提交 issue](https://github.com/fan3cn/bayeschat/issues) —— 这是主要渠道
- **Discord：** [discord.com/invite/6sQVmYzUaP](https://discord.com/invite/6sQVmYzUaP) —— 想快速问一句就来这里
- **X：** [@bayeschat](https://x.com/bayeschat) —— 发布公告
- **邮箱：** <support@bayeschat.xyz>，用于你不想公开发布的内容
- **隐私政策：** [bayeschat.xyz/privacy.html](https://bayeschat.xyz/privacy.html) 是权威页面
  （[为什么本仓库只放链接](docs/privacy.md)）
- **全部功能：** [FEATURES.md](FEATURES.md)
- **每个版本对外怎么说：** [WHATS_NEW.md](WHATS_NEW.md) 与 [release-notes](release-notes/)（App Store 文案，中英文）
- **横向对比：** [iOS 上 BYOK AI 对话应用对比](https://bayeschat.xyz/blog/posts/2026-09-18-best-byok-ai-chat-clients-ios.html)

反馈问题时，请附上应用版本、设备型号、iOS 或 iPadOS 版本、你使用的服务商与模型，以及是否涉及
MCP。这五项信息能把「用不了」变成可定位的问题。
