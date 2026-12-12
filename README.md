# documentary-engine

分镜数据（EDL）驱动的科学影像渲染引擎。

![Paper VI 视频摘要帧](docs/still-papervi-c02.jpg)

## 问题

科学影像制作通常依赖非线性编辑软件，逐镜手工调整。该工作方式存在三项结构性缺陷：

1. 不可复现：修改单帧需要重新剪辑，无法由参数重建
2. 不可复用：镜头组织方式依赖操作者经验，难以移交
3. 不可检验：画面是否成立依赖观看判断，缺少可计算的验收条件

## 方法

以单一 JSON 文件（EDL）承载全部创作决定；渲染器不包含叙事知识，仅解释字段。

```
剧本（约 30 行） → 分镜草案（EDL） → 渲前质检 → 逐帧渲染 → 编码 → 交付物
```

渲染为纯函数：第 i 帧由 `t = i / fps` 唯一确定。该性质带来三项工程结果：

| 性质 | 实现 | 实测 |
|---|---|---|
| 增量渲染 | 镜头级内容哈希，仅重渲变更镜头 | 单镜修改 13× |
| 并行渲染 | 多浏览器实例分段 | 2 实例 3.7× |
| 渲前质检 | 五类检查，30 秒内完成 | 拦截大量结构错误 |

## 架构

| 模块 | 职责 |
|---|---|
| `director/` | EDL 读写、镜头库（21 种）、剧本到分镜草案的转换 |
| `render/engine/` | 渲染器：DOM 排版与 Canvas 图形，九个模块 |
| `qc/` | 结构、排版、色彩、时间、指标五层质检；含 9 项合成用例 |
| `io/` | 页面构建、逐帧捕获、渲染调度、编码、配乐、交付物 |
| `examples/` | 五份完整 EDL：三支纪录片与两个风格样本 |
| `reference/` | 阈值、图形语言规范 |
| `docs/` | 方法与风格说明 |

### 渲染器模块

| 文件 | 作用 |
|---|---|
| `core.js` | 主循环、时间轴、图层合成、五种色调 |
| `text.js` | 六层字幕、累积生长、关键词着色 |
| `graphics.js` | 21 种程序图形 |
| `graphics-camera.js` | 图形摄像机：推拉、平移、视差 |
| `graphics-waves.js` | 波束叠加、粒子场 |
| `graphics-sci.js` | 科研风格图形：极坐标网格、波前、黑洞、轨道体 |
| `graphics-extra.js` | 补充图形：时间轴、柱状、散点 |
| `asset.js` | 素材加载与色彩处理 |
| `main.js` | EDL 解析与场景调度 |

## 能力

- **六层字幕**：主叙事、引语、数据、角落计数、资料出处、时间刻度；累积生长与关键词着色
- **图形摄像机**：推拉、平移、非等比拉伸、深度分层视差；标注层不参与变换
- **21 种程序图形**：网格与坐标轴、线与光、数据、粒子与空间、信号
- **调色系统**：五种色调，仅作用于素材层，文字不受影响
- **交付物**：SRT 字幕、封面、章节、素材授权清单

## 用法

```bash
python film.py lint   examples/sci-style.json          # 分镜校验
python film.py draft  script.md -o examples/demo.json  # 剧本 → 分镜草案
python film.py preview examples/sci-style.json         # 渲前预览
python film.py render  examples/sci-style.json --out out/  # 逐帧渲染
python film.py all     examples/sci-style.json         # 全流程
```

并行渲染指定端口段，避免实例冲突：

```bash
python film.py all examples/sci-style.json --workers 2 --base-port 9620
```

## 实测

| 作品 | 镜头 | 时长 | 覆盖率 | 亮度 |
|---|---|---|---|---|
| sci-style（风格样本） | 8 | 16 s | — | — |
| demo-europa | 6 | 40 s | — | — |
| galileo-draft | 21 | 180 s | 0.390 | 40.1 |

渲染速率：960×540 约 0.3 秒/帧；1920×1080 约 1.2 秒/帧。

## 案例成片

| 成片 | 时长 | 内容 |
|---|---|---|
| `voyager-final-v8.mp4` | 180 s | 《单程票》旅行者号 |
| `galileo-final.mp4` | 180 s | 《伽利略号的最后一天》 |
| `galileo-draft-final.mp4` | 180 s | 由 30 行剧本生成的草案版 |
| `sci-style-final.mp4` | 16 s | 科研可视化风格样本 |
| `demo-europa-final.mp4` | 40 s | 装配验证（木卫二） |

风格工程与产线规范见 [studio-proof-film](https://github.com/Shaun-wei-ly/studio-proof-film)。

## 文件

| 路径 | 内容 |
|---|---|
| `film.py` | 命令行入口 |
| `SKILL.md` | 作为 agent skill 使用时的说明 |
| `examples/*.json` | 完整 EDL 示例 |
| `reference/thresholds.json` | 量化阈值 |
| `reference/graphics-language.zh.md` | 图形与配色规范 |
| `docs/sci-style-breakdown.zh.md` | 风格来源分析 |
| `docs/grammar.zh.md` | 动画语法 |
| `docs/aesthetic-brief.zh.md` | 审美与风格参考（外部资料整理） |
| Releases | 五支样片 |

## 风格工程

风格不是事后调色，而是产线里可检查的条目。三层分工：

| 层 | 内容 | 位置 |
|---|---|---|
| 语法 | 镜头类型、时长分布、转场、字幕层级 | `docs/grammar.zh.md` |
| 规范 | 配色、排版、图形语言、禁止项 | `reference/graphics-language.zh.md`、`reference/thresholds.json` |
| 源流 | 风格来源与外部参考整理 | `docs/sci-style-breakdown.zh.md`、`docs/aesthetic-brief.zh.md` |

规范与调色板的完整版见 [studio-proof-film](https://github.com/Shaun-wei-ly/studio-proof-film)（`spec/`、`grammar/`）。

## 已知限制

- 渲染依赖 Chromium 系浏览器与 DevTools 协议
- 图形为二维投影近似，无真实三维几何
- 素材仅接入 NASA 图库
- 配乐仅支持现成曲目裁切与响度包络
- 路径依赖 Windows 环境

## 许可

MIT。素材为 NASA 公有领域；示例配乐为 CC BY 4.0。
