# Claude 生成视频的审美：资料包 v1

> 整理日期：2026-12-09
> 用途：为《The Skipped Step / 讲习台》做竞品与参考拆解；也作为"AI 代码动画审美"这条研究线的外部证据。
> 采信原则：官方口径 > 可复核的量化评测 > 个人经验帖；每条都标了来源类型。

---

## 0. 先校准三件事（否则会找错资料）

1. **Claude 没有视频生成模型。** 所有"Claude 生成的视频"都是**代码渲染出来的视频**：Claude Motion（应用内，模板→代码→MP4）、Claude Code + Remotion/HyperFrames/FFmpeg、或通过 MCP 调用外部生成/剪辑 API。官方原话：Claude Motion"不使用视频生成模型，因此不会生成真实影像或人物"。
   - 来源：[JSON2Video 的 2026 路线总览](https://json2video.com/claude-video/)（第三方整理，标注了价格与日期）
2. **"Claude 的审美"是多源的，不是单一风格。** 至少五层：默认值 / 工具链 / 风格包 / 题面提示 / Anthropic 品牌。很多"Claude 美学"其实是**提示词或评测题面规定的**（例如黑底霓虹 SVG 题）。
3. **版本口径要小心。** 2026 年 10 月那波"Fable 5.5 做的动画"里，有相当一部分来自**未经官方确认的灰度路由模型**（当时官方最新为 9 月 1 日的 Fable 5.1，见 53AI 文章）；而 Claude Opus 5.5 是官方版本。引用爆款案例时标注"作者自述/未确认"。

---

## 1. 官方口径与产品

| 资料 | 内容 | 用途 |
|---|---|---|
| [Claude Motion 帮助中心](https://support.claude.com/en/articles/17454997) | 2026-10-08 公布，Team/Enterprise 内测；描述动画→模板→代码→导出 MP4；示例是讲解片、动态图表、产品演示 | 官方"克制、图表化"的审美基线 |
| [JSON2Video：Can Claude make videos?](https://json2video.com/claude-video/) | 把 5 条路线讲清楚：Claude Motion / Remotion / HyperFrames / 生成 API（Runway、Veo）/ 剪辑 API（JSON2Video）；含成本与适用场景 | 理解"路线即风格" |
| [Anthropic "Hard Questions" 广告](https://www.anthropic.com/news/hard-questions) | 2026-07 官方品牌片：燃烧的房子、墓地、监控人群；"There's hope in hard questions."；结尾 "Keep thinking."；引发争议，Altman 调侃 | 官方品牌审美：暗、克制、伦理、反爽感 |
| [Gizmodo Japan 的争议复盘](https://www.gizmodo.jp/article/anthropic_claude_new_movie/) | 广告为什么让人不适：墓地镜头、悲观基调、"说教感" | 反面案例：审美与品牌意图错位 |
| [Ad of the Week（Campaign）](https://www.campaignlive.com/article/ad-week-anthropic-hard-questions-mother/1964334) | 行业对这支片子的评价 | 官方审美在广告业内的位置 |

---

## 2. 案例库 / 风格包（"货架"）

| 资料 | 内容 | 用途 |
|---|---|---|
| [zhuyansen/awesome-opus-5.5-video](https://github.com/zhuyansen/awesome-opus-5.5-video) | 用 Opus 5.5 做的视频、动效、3D、游戏合集：原帖 + prompt + 源码，中英双语 | 案例库（按类型浏览） |
| [jacobbubu/claude-opus-5-5-js-animation-research](https://github.com/jacobbubu/claude-opus-5-5-js-animation-research) | **30 个已验证的浏览器动画案例，按 X 浏览量排序**，附视频/截图/prompt/方法 | 找"什么审美在传播上有效" |
| [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | **54 个案例 + 可直接复制的提示词** | 复现实验的起点 |
| [alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) | 35 种艺术风格 × 9 种解说语法；"用代码让画动起来" | 风格包代表作 |
| [GODGOD126/opus-5-5-86-styles-in-motion](https://github.com/GODGOD126/opus-5-5-86-styles-in-motion) | 86 种代码讲解动画风格 | 风格货架 |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 99 种影片风格工具箱 | 风格货架 |
| [Hype-yolo/claude-motion-skill](https://github.com/Hype-yolo/claude-motion-skill) | 47 个开源案例，场景可编辑 | 风格货架 |
| [remotion-dev/claude-code-plugin](https://github.com/remotion-dev/claude-code-plugin) | Remotion 官方 Claude Code 插件 | 工程路线 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | HTML 即视频的开源渲染器（headless Chrome + FFmpeg） | 工程路线 |

> 读法：这批不是"审美研究"，是**审美商品化**——创作者把"长相"预置成可选项。你要防的不是做不出来，而是被货架淹没。

---

## 3. 量化评测（最接近你方法论的一类）

| 资料 | 内容 | 关键数字 |
|---|---|---|
| [AgentSkillsHub：怎么让 Claude 做的动画不千篇一律](https://agentskillshub.top/blog/make-claude-animations-that-dont-look-alike/zh/) | 2026-11-18 实测：6 类动画任务 ×（装/不装 skill）；对比八帧拼图 | 不装 skill 也 5/6 达标，6 题共 $1.77、每题 0.9–4 分钟；**同一份 brief → 同一个长相**（奶油底、左面团右钟、底部深色字幕条） |
| [XSCT 评测：SVG 霓虹 LOGO 动画](https://www.xsctbench.com/testcase/w_svganima_024/claude-haiku-5-5?diff=basic) | 三档难度（基础/进阶/困难）由 Claude/Gemini/Kimi 互评 | 90.7 / 90.4 / 91.6 分；但**题面本身规定黑底+霓虹青/粉+发光+描边动画**——"霓虹赛博"是题面产物 |
| [HuggingFace：用 Opus 5.5 做视频的确定性渲染管线](https://huggingface.co/blog/karmen-beatapi/how-to-make-videos-with-claude-opus-5-5) | 从 prompt→代码→逐帧渲染→编码的工程流程 | 工程复现 |
| [claude-code-handbook：Remotion 动态图形指南](https://github.com/ThamJiaHe/claude-code-handbook/blob/main/docs/motion-graphics-claude-remotion-guide.md) | Claude Code + Remotion 的工作流与坑 | 工程复现 |

---

## 4. 批评与方法论（"为什么都一样"）

- **AgentSkillsHub 的五条解法**：①给参考图（"这是最重要的一步"，来自一位累计 260 万播放的作者）②写风格说明（配色色值、字体、缓动、转场、场景地点、每镜一个标志细节）③用风格包起步 ④把所有时间点集中到一张表 ⑤看帧不看代码。
- **Reddit 证据链**：849 赞帖说"差在字体和转场"；r/ClaudeCode 帖说"做出来的每一样东西都长一个样"；r/ClaudeDesign 抱怨"带源码的高质量动画范例难找"。
- [53AI：huashu-art-motion 发布](https://www.53ai.com/news/MultimodalLargeModel/2026100657108.html)：记录了 2026-10 那波"Fable 5.5"爆款（3 分钟带原创配乐、6000 赞；超人换画风一镜到底 67 万浏览）、复刻方法（运动热力图找运动区域）、8 种 YouTube 解说风格（白板 / Vox / Kurzgesagt / 3Blue1Brown / 发布会 UI / 财经图表 / 故事 / 动态文字）。
- [钛媒体：Claude、GPT"跨界"做视频，视频模型的护城河还牢吗](https://www.tmtpost.com/8160182.html)：行业视角——代码视频 vs 生成视频的竞争。
- [界面：Vibe Video 杀来，可灵 4.0 腹背受敌](https://www.jiemian.com/article/15181228.html)：同类行业判断。
- [JSON2Video 的路线对比](https://json2video.com/claude-video/)：同一模型换渲染路线 = 换审美（Claude Motion 的模板感 vs Remotion 的 React 生态 vs HyperFrames 的网页感 vs 生成 API 的真实影像）。

---

## 5. 解构：Claude 生成视频的审美来自哪五层

| 层 | 具体内容 | 证据 | 可测吗 |
|---|---|---|---|
| ① 默认值层 | brief 只写"发生什么"时模型填的安全默认：奶油/近黑底、左图右文、居中标题、圆角卡片、底部深色字幕条、无衬线字体、淡入淡出 | AgentSkillsHub 八帧对比 | 可测：布局重心、圆角率、字幕条位置 |
| ② 工具链层 | 渲染路线决定质感：Claude Motion 的模板化图表感 / Remotion 的 GSAP 缓动 / HyperFrames 的网页排版 / FFmpeg 的拼贴感 | JSON2Video 路线表 | 可测：缓动曲线、转场类型、字体栈 |
| ③ 风格包层 | 35/86/99 种预置风格；审美从"生成"变成"选择" | huashu 等仓库 | 可测：风格包使用率、风格间距离 |
| ④ 题面/提示层 | 评测与教程的题面规定黑底霓虹、发光、描边动画 → "霓虹赛博"是题面审美 | XSCT 题面 | 可测：题面关键词 vs 输出特征 |
| ⑤ 品牌层 | Anthropic 官方广告与产品 UI：低饱和、暗调、衬线+无衬线搭配、克制、"Keep thinking" | Hard Questions 广告 | 可测：官方物料 vs 社区作品的色相/亮度分布 |

---

## 6. 与讲习台的对照（你的差异化在哪）

| 维度 | "Claude 默认长相" | 你的讲习台 | 判断 |
|---|---|---|---|
| 背景 | 奶油色或纯黑 + 霓虹渐变 | 近黑底（luma 13.6，gamma 后 26） | 你更"仪器" |
| 布局 | 左图右文 / 居中标题 | 左板书 + 右模型台 + 底字幕 + 顶 HUD | 你更"讲台" |
| 文字 | 短标题 + 大留白 | 可滚动推导链 + KaTeX | 你是"推理载体" |
| 运动 | 淡入淡出 + 缓动 | 逐帧纯函数 + 台面微动 | 你可逐帧复现 |
| 正确性 | 不保证 | sympy/数值核验 + QC 阈值 | **你的真护城河** |
| 同质化风险 | 高（默认值/风格包） | 低（格式独有） | 但要防"风格包化" |

结论：**Claude 生成视频的审美，约等于"默认值 + 路线 + 风格包 + 题面 + 品牌"的合成；它缺的恰恰是"可验收"这一层。** 这与你《约束的审美》的结论同构：风格是约束的下游；而"正确性"是约束里最贵的一条。

---

## 7. 建议的下一步（接 04-参考片拆解）

1. **取样**：从上述案例库挑 8–12 条（覆盖 ①默认长相 ②风格包成品 ③Claude Motion 模板 ④Remotion 电影感 ⑤Anthropic 官方广告），下载/录屏。
2. **测量**：沿用 `04-参考片拆解` 的算法（480×270 / 6fps）：frame_diff、moving_ratio、luma、饱和度、主色相、切点间隔；另加三项文本布局指标——字幕条位置、左图右文比例、圆角卡片率。
3. **对照**：和你 EP.01 的 `qc.json`（frame_diff 1.17、moving 1.0、luma 13.6、hue 222°）放进同一张表。
4. **产出**：《Claude 生成视频 vs 讲习台：审美差异实测》，既可作为 EP.02 的风格依据，也可作为 X 上的一篇内容（"为什么 AI 做的视频都长一个样——我测了 12 条"）。

---

## 8. 可靠性分级

- **A 级（可复核）**：官方帮助中心、JSON2Video 路线表、XSCT 评测页、AgentSkillsHub 实测（有帧、有成本）。
- **B 级（作者自述/社区）**：GitHub 案例库、Reddit 帖、53AI 转述的爆款数据。
- **C 级（需存疑）**：灰度模型"Fable 5.5"相关作品、无法核实的播放量/点赞数。
