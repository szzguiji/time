# TASK-A-001 · 三张静帧审片单

导演已通过第二轮整体美术方向。[第三轮镜头 04、钟表工程下载及测试记录](r3/README.md)

2026-12-12 更新 · [第二轮审片、钟表分层测试及未决事项](r2/README.md)。下文保留首轮记录。

作品 A《在全世界统一时间之前》｜V3.3.2｜2026-12-11｜第一阶段已出图，待导演审片。

| 镜头与分镜位置 | 审片图（1920 × 1080） | 看点 |
|---|---|---|
| 02 · 00:02–00:07 | [办公室](02-office.jpg) | 左窗的侧光落到木壳墙钟、桌边怀表和空白纸上。地点字幕指向事件发生地，室内布局为导演示意。 |
| 03 · 00:07–00:15 | [12:00 墙钟](03-wall-clock.jpg) | 取停钟瞬间。特写直接取自 02 的底图，长短针共轴向上，粗短的时针露在细长的分针两侧。 |
| 04 · 00:15–00:21 | [怀表与等待](04-waiting.jpg) | 手扶怀表，表盘朝向持表人。观众能读到的仍是后景墙钟的旧芝加哥时间 12:00。 |

**输入。** [导演方案](../../director/director-plan-v3.3.2.md) · [完整旁白](../../script/director-script-v3.3.2.md) · [时间轴](../../storyboard/timeline-v3.3.2.csv) · [任务书](../task-A-001-opening-sample-v3.3.2.md) · [开场分镜](../../storyboard/opening-sample-storyboard-v3.3.2.md) · [视觉提示词包](../prompt-pack-opening-v3.3.2.md)

**史料与素材。** 地点、日期、旧芝加哥时间正午停钟和持表等候来自项目采用的同期报道转录。原报扫描待核。报道所述 9 分 32 秒是旧芝加哥时间正午停钟至新中央标准时间正午的间隔，三张图只取信号到达前的场景。制图未使用转录网站的图片、排版或原文截图。[NEWS-005 材料卡](../../../shared/archive-catalog/newspapers/NEWS-005.md) · [项目采用的报道转录](https://chicagology.com/transportation/timeconvention/)

**制作自检。** 已逐张打开审片 JPEG，核对画幅、指针方向、镜头 03/04 的旧时间标签、右上的“导演示意／非历史照片”和画面下方的来源说明。三张预览均为 16:9；钟面、字幕和手部可见，画面未指认具体职员、授时线路或墙钟型号。本次新增采购与付费 API 支出为 0。

**待导演判断。** 在静音条件下依次看 03、04，确认视线移向怀表后仍能认出背景旧钟停在 12:00；同时审看纸雕手部质感和字幕分量。三张图仅供作品 A 内部审片。导演意见待录入；动态样片、声音及五人理解测试留待后续阶段。

## 素材与生成记录

全部图像于 2026-12-11 使用 Codex 内置 ImageGen 和本地 Pillow 13.0.0 后期完成。ImageGen 接口未返回底层模型版本或随机种子。三张审片图的创作及后期署名均为作品 A 制作／Codex，画面已标注导演示意。使用范围为本次内部审片，公开使用待作者确认。未引入外部摄影、纹理或档案媒体；宋体及微软雅黑由本机 Windows 字体栅格化，仅交付像素成图。

| 工序 | 输入 → 输出（原始 PNG） | 编辑及选用状态 |
|---|---|---|
| 02 初稿 | 提示 1 → `exec-6a7b45eb-f37f-43cc-8fc1-119d1135d5dd.png` | 原始生成稿；窗外地貌与室内杠杆引入了多余的地点和设备暗示，舍弃。 |
| 02 修订 | 初稿 + 提示 2 → `exec-37382766-51cd-49e2-ab00-2ba347820410.png` | 选作办公室底图；窗面改为透光纸面，右墙留白。 |
| 03 特写 | 02 修订底图 → 裁切放大 | 沿用提示 1、2。同一底图取景，不另行生成墙钟。 |
| 04 等待 | 02 修订底图作参照 + 提示 3 → `exec-669d3b6f-ce42-470b-a1be-05827659edbf.png` | 选作手部、怀表与后景底图；怀表朝向观众的一侧只露出表壳。 |

仓库外媒体包位于本机 `%USERPROFILE%/.codex/visualizations/2026/12/11/01a265a6-9f54-7590-96bd-560e166373e3/task-a-001/`。其中 `originals/` 保存上述三次原始输出（1672 × 941）；`compose.py` 为静帧合成工程；`02-office-clean.png`、`03-wall-clock-clean.png`、`04-waiting-clean.png` 为叠字前的 1080p 工作底图。

后期用原生成图的纸纹重绘同一套 60 格刻度、时针和分针，分别贴合两张底图的表圈，等待镜头的钟面略作柔化。近景从办公室底图像素框 `(431, 10, 1303, 501)` 取景。统一缩放、手工叠字，输出 RGB JPEG，质量 88、4:4:4 采样。以仓库根目录为工作目录，用装有 Pillow 的 Python 执行媒体包内的 `compose.py` 可重新输出。

## 实际发送给 ImageGen 的提示词

### 1 · 镜头 02 初次生成

> Historical-scene. 16:9 landscape, one full bleed cinematic still for a contemporary Chinese historical documentary, a clearly handmade, dimensional paper and woodcut diorama of a generic US 1880s railroad dispatcher's office. Restrained museum-quality illustration with layered handcut silhouettes, fine engraved hatching, natural side window light, matte off-white paper, muted charcoal blacks and copper-grey metal. A plain wood cased octagonal schoolhouse-style wall clock with a short glass-fronted pendulum case is front-facing around center of frame, dial is a clean ivory circle seen straight on, two overlapping black hands vertical pointing to the twelve o'clock marker, small radial ticks only. Daylight from a half visible sash window at left falls across textured plaster; foreground wood desktop, a shut pocket watch and chain, two blank sheets, subdued silhouette of telegraph key at far edge. Gentle cinematic light in deep shadows. Distinct planes and cropped desk edges give depth; quiet and economical composition, subtitle-safe lower edge, no text generated, no clock numerals, stamps, logos or writing, no people or faces, no fake photographs or document borders. Render as a finished editorial illustration, not a page mockup.

### 2 · 镜头 02 定向修订，也是镜头 03 的底图

> Edit the provided original paper-relief illustration in place. Keep the identical camera framing, exact same eight-sided walnut clock in the exact same spot, central vertical clock hands at noon, desk and closed watch. Replace the entire scenery seen THROUGH the left window with soft translucent pale paper daylight through frosted panes, without visible mountains, landscape, buildings or tracks. On right wall remove the large row of levers and board and replace with an uninterrupted gently shadowed bare plaster wall. Preserve the angle of the window light, woodcut grain and sculpted matte paper. Desaturate overtly orange wood a little towards ash brown and copper-grey. Clean textless modern museum illustration.

### 3 · 镜头 04，参考镜头 02 修订底图

> Produce a new shot of the exact same handmade paper relief / woodcut miniature scene in the reference, 16:9 cinematic close-up at desk height, maintaining left window light and same ash brown, copper-grey, coal and cream paper palette. Change framing completely. Primary subject, large in the middle-right foreground: a plain metal pocket watch with fine chain, held just above the wooden desk by an unidentified person's fingers. The watch is open and tilted TOWARD its holder and AWAY from the audience, so we see the elegantly chased, unbranded exterior back of the watch and the narrow edge of the open lid, but cannot read its dial. A natural anatomically correct thumb and two resting fingers touch the case. Render hand as carefully sculpted warm grey paper with subtle engraved contour marks, no portrait or uniform. In middle-left background, on a slightly softer plane but clear enough to read, SAME eight-sided wooden wall clock, blank ivory tick dial with short and long hands perfectly superimposed pointing straight to twelve o'clock at the top, same narrow pendulum case. Quiet held pause, natural perspective, 3 dimensional paper shadow, ample visible desk at bottom for subtitles, spare intimate detail, no text, no writing, no digits, no extra clock/watch, no fake historic photo, no grunge.
