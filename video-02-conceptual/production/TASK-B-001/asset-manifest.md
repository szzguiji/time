# 资产清单｜TASK-B-001

**内部文件，不进入动画。** 本清单保留图形、字体、素材、生成方式、来源和许可记录；这些信息用于制作与权利核查，不作为片内字幕、片头片尾卡或史料出处展示。

## TEST A 动态预演 V0.1 · 2026-12-12

作者本轮明确批准使用已审 K01–K05 制作 TEST A。下列改编图形和声音均为 B 项目自制，限本项目使用。制作部以代码生成，未购买、下载或嵌入第三方音效、照片、AI 图、档案、地图或配乐。工具和字体沿用下文许可记录，版本见 [独立锁文件](animatic/pnpm-lock.yaml)。[画板来源](boards/README.md) 和 [20 项校验值](boards/SHA256SUMS) 保持原样。

| 来源或资产 | 执行方式与使用范围 |
|---|---|
| K01 · STATION_BASE、PERSON、SHADOW、CLOCK、WATCH、MARK | [只读准备](animatic/prepare.mjs) 取 platform、ink、hands。[站台和人物](animatic/cast.jsx) 扩展画幅、分层行走、抬腕和转身。A01–A05、A08、A09 共用杆脚与座椅，S1/S2 只区分先后。 |
| K02 · Wrist | 复用腕表局部图形，按 TEST A 设为九点。未取尾声读数、两人同框、共同轴或汇聚环。A07 两条墨线各自止于地点符。 |
| K03 · CHECK_DRAW | 复用手指、衣袖与铅笔轮廓。按笔尖位置分两段绘制笔迹，A02/A03 各一次，A08 复用。 |
| K04 · MAP_L1 | 仅查验地图和时间轴分层约束。本轮无地图镜头。 |
| K05 · DAYLIGHT_WINDOWS | 仅查验共同瞬间与两次先后抵达的区别。本轮无窗景或共同事件轴。 |
| CARD、TITLE、REPLAY、SHADOW_STRIP、INK_LINES | [九段场景](animatic/scenes.jsx) 使用原约定卡、同源倒放与回放、纸面标题、无刻度影子条和缺字段卡。字体沿用 Noto Sans SC 500/700 转曲。 |
| SFX_STEP_LEFT、SFX_STEP_RIGHT、SFX_AIR | [原始合成程序](animatic/sound.mjs) 固定种子 120526，以不同节奏的足跟、鞋底冲击及滤波噪声生成 wait.wav、travel.wav、air.wav。 |
| SFX_PAPER、SFX_PENCIL、混音 | 同一程序用摩擦噪声和包络生成 paper.wav（含衣料、回溯、落桌）、pencil.wav。五路浮点信号混音、软限幅后输出 mix.wav，分轨单独保留余量。[时间、声像与增益](animatic/review/cues.json)。 |

本地目录为 `animatic/out/`。六个 WAV 均在 audio/，各 70 秒、48 kHz、双声道 PCM16。三版 MP4 与 frames/ 下九张 PNG 均为 1920×1080。[文件名、用途和预览](animatic/README.md) · [媒体 SHA-256](animatic/review/media-sha256.txt) · [检查结果](animatic/report.md)。

事实边界依据[分镜 §1](../../storyboard/sample-tests-v0.3.md)。两地同日，赶路者保留西侧出发地时间。09:00 来自约定与各自时钟。杆影不用于换算。未引入真实地点、日期、旅时或历史数据。受众界面按 V0.4.4 §2.8 执行。

## 静帧 V0.1 实际交付 · 2026-12-12

[图像与源文件索引](boards/README.md) · [20 份制品的路径及 SHA-256](boards/SHA256SUMS) · [环境与检查](boards/report.md)

图形作者为本项目 B 制作部（Codex 辅助编写矢量代码）。创作输入为本任务 CODEX-TASK、分镜 V0.2、视觉规范、V0.4.3 §§3–5、8.4。以 React 路径、图形、裁切和固定种子纸纹生成，未调用图像生成模型或使用图像提示词，未嵌入旧海报、摄影、现实地图或第三方插图。以下自制图形限本项目 B 静帧审阅，不另授第三方许可，正式片使用待作者确认。每组画板有 1920×1080 SVG、同尺寸 RGB PNG 和 360×203 PNG。

| ID | 文件或组件 | 本次使用与状态 |
|---|---|---|
| STATION_BASE、PERSON_WAIT、PERSON_TRAVEL | [StationBase、Person、Platform](boards/src/platform.jsx) | K01、K02 同一 946×928 局部场景，纸剪影以衣摆、背包、姿势区分 |
| SHADOW_S1、SHADOW_S2、SHADOW_STRIP | [Shadow、ShadowStrip](boards/src/platform.jsx) · [S1](boards/vector/shadow-strip-1.svg) · [S2](boards/vector/shadow-strip-2.svg) | 站台定性杆影，另导出 1720×124 无刻度纸边各一张 |
| CLOCK_STATION、WATCH_ORIGIN、MARK_SQUARE、MARK_TRIANGLE | [Clock、Readout、Mark](boards/src/ink.jsx) | K01–K03 表盘、双针与等宽数字，K04 复用车站符 |
| CHECK_DRAW | [CheckDraw](boards/src/hands.jsx) | K03 手、笔尖及自检笔迹末态，尚无逐笔动画 |
| CARD | [Card](boards/src/ink.jsx) · [原约定](boards/vector/card-original.svg) · [问题](boards/vector/card-question.svg) · [补全](boards/vector/card-filled.svg) | 1540×250，补全文字为尾声概念测试排版，未改导演稿 |
| INK_LINES、EVENT_AXIS | [InkLine、Axis](boards/src/ink.jsx) | K02 路径与环，K04 无环刻度，K05 贯穿三窗的共同参照 |
| MAP_L1、DAYLIGHT_WINDOWS | [MapL1](boards/src/maps.jsx) · [Window](boards/src/windows.jsx) | K04 平面纸层，K05 三种虚构窗景，均为静帧 |
| FONT_CN、FONT_NUM | [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) · [Fontsource 5.3.2](https://www.npmjs.com/package/@fontsource/noto-sans-sc/v/5.3.2) | 包内元数据 v41、Google Inc.、SIL OFL 1.1，核对包内 LICENSE。500/700 中文及拉丁子集，数字 0–9 的 700 字重字宽均为 590 字体单位。用 opentype.js 转为画面轮廓，无字体文件入库 |

个人项目使用 [Remotion 免费许可](https://www.remotion.dev/license)，核对安装包 4.0.549 的 LICENSE.md。未采购或订阅。TITLE、REPLAY、全部 SFX 和动态绘制留待后续获批阶段。

所有条目必须记录来源、权利/许可、创建方式与使用范围；AI 概念图仅内部创意参考，非历史照片，不能直接作为最终镜头。无购买、无外部历史图片、无外部音乐。本轮媒体大文件不直接进普通 Git；可通过本地/作者认可的制品存储交接。

## 已存在的参考（对话/本地文件，未入 Git、未验收）
| Ref | 文件名 | 来源与允许用途 | 评审缺陷 |
|---|---|---|---|
| REF01 | 车站九点的错身时刻.png | 既有 AI 概念图，内部构图研究 | 保留固定机位方向；实际钟针、地点符需重制 |
| REF02 | 车站相遇_时间汇聚_马会.png | 既有 AI 概念图，内部镜像参考 | 汇聚关系与杆影必须明确分离 |
| REF03 | 折纸地图剧场_唯一子午线.png | 既有 AI 概念图，折痕研究 | 不锁定唯一红线/真实地理坐标；改用L1与墨色 |
| REF04 | 同一规则下的三段时光.png | 既有 AI 概念图，窗景研究 | 容易被理解为先后时段；改为明确同一瞬间、不同地点 |
| REF05 | a_minimalist_paper_collage_cut_paper_illustrati.png | 本聊天生成图，内部研究 | 钟面多指针/数字不一致，不能直接用；保持匿名现代剪影 |
| REF06 | a_cinematic_storyboard_production_board_layout_in.png | 本聊天生成分镜海报，内部构图参考 | 暖棕复古、字体/符号/时间码错误，不是执行时间轴 |
| REF07 | _contact_sheet_review.jpg | 既有概念图汇总，内部比对 | 仅提供视觉取舍，不证明资产通过 |

上述 AI 参考不进入公开成片；原生成参数与完整提示词当前未全部可复核，记为缺失，未来如要采用任何一张须补来源记录与权利核对。无需这些图片也可复现本轮矢量样片。

## 原制作包拟制矢量／声音资产（计划留档，状态见上表）
| ID | 交付建议 | 创建/许可目标 |
|---|---|---|
| STATION_BASE | station.svg/组件、固定杆/长椅/远景/钟框 | 原创矢量，仅 B |
| PERSON_WAIT / PERSON_TRAVEL | 独立匿名轮廓与动作组件 | 原创矢量，无历史人物 |
| CLOCK_STATION / WATCH_ORIGIN | 可参数化矢量钟面与数字 | 原创；共同数据驱动指针和数字 |
| SHADOW_S1 / SHADOW_S2 / SHADOW_STRIP | 锁定杆脚；两个定性状态；纸边影子条 | 原创几何；不标实际角度/差值 |
| MARK_SQUARE / MARK_TRIANGLE / CHECK_DRAW | 两个地点符、人物手写自检动画 | 原创几何；勾非认证 |
| CARD / TITLE / REPLAY | 排版卡片、片名、镜头复用 | 原创；字体许可待核对 |
| INK_LINES / EVENT_AXIS | 墨线、独立轴、墨色空心环 | 原创矢量；事件点不接影 |
| MAP_L1 / DAYLIGHT_WINDOWS | 抽象地图平面纸层、并列窗景 | 原创示意；非真实地图 |
| SFX_STEP_LEFT / SFX_STEP_RIGHT / SFX_PAPER / SFX_PENCIL / SFX_AIR | 独立节奏、纸/笔/环境 | 原创合成或自录，登记方法；不使用历史录音 |
| FONT_CN / FONT_NUM | 中文、数字字体 | 使用现有授权明确字体；登记名称/版本/许可，不随包分发未授权字体 |

交付时将每个实际路径、生成/制作方法、版本、许可、尺寸、用途、状态及 SHA256（媒体）补齐；缺许可的资源不得入渲染。若 AI 生成新图，记录实际提示词/生成记录/日期/用途，明确是导演示意。
