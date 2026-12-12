# TASK-A-001 · 第二轮静帧审片

2026-12-12 · A 历史叙事版 · V3.3.2 · **整体美术方向通过**。下文保留送审时记录。[第三轮候选图及工程交付](../r3/README.md)

本轮沿用首版构图，补充陈设说明、拆分墙钟、试做怀表盘缘。请依次看三张图，再看分层测试。建议在手机尺寸复看一次，判断观众的视线从怀表移向墙钟时，能否认出停住的 12:00。

| 镜头 | 上一轮 | 本轮 1920 × 1080 | 导演审看重点 |
|---|---|---|---|
| 02 | [原办公室](../02-office.jpg) | [办公室](02-office.jpg) | 右上双行说明能否在 5 秒内看清，是否挤占日期与地点的阅读时间？ |
| 03 | [原墙钟](../03-wall-clock.jpg) | [墙钟特写](03-wall-clock.jpg) | 12 点方向的长短针能否辨认为两根重合的针？ |
| 04 | [原表壳](../04-waiting.jpg) | [怀表露出盘缘](04-waiting.jpg) | 半开表盖能否让人看懂职员正在看表？后景旧钟仍是唯一可读的时间吗？ |

## 独立视觉复查

依据 [任务书](../../task-A-001-opening-sample-v3.3.2.md)、[分镜](../../../storyboard/opening-sample-storyboard-v3.3.2.md) 和 [原始提示词](../../prompt-pack-opening-v3.3.2.md)，从提交 `4f7b181` 的三张 JPEG 重新检查。制作端复查与导演验收分别记录。旧图与初次生成过程见 [首轮审片单](../README.md)。

**02 · 办公室**　首版的左窗光、木框和桌边铜器建立了空间关系。具体地点与精细陈设同时出现，原来的“导演示意／非历史照片”容易让观众以为陈设有现场图像依据。本轮在同一标识下增加“室内陈设非历史原貌”，无字画面沿用首版。静帧取正午造型，镜头 02 到 03 的临近正午动作仍待设计。

![办公室陈设说明](02-office.jpg)

**03 · 停钟**　首版正面构图使指针易读，缩小后两针容易合成一条黑线。旧特写裁到摆杆上端，无法单靠这张图评估摆锤。新母版将时针左右两面分色，保留原八角木框、左侧亮边、轴心及取景范围。完整摆锤见下方测试图。

![旧芝加哥时间正午](03-wall-clock.jpg)

**04 · 等待**　旧版雕花表壳占据前景，看表动作主要靠字幕解释。本轮试用表盖遮住针轴和双针，只露出一弧浅色盘缘。前景刻度用于识别怀表，无法据此确定时刻或所属铁路。后景墙钟沿用原图。画面下方时间标签贴近表链，缩小后的清晰度待审。

![半开表盖与远处停钟](04-waiting.jpg)

## 墙钟分层与复用

![分层独立控制测试，各测试角度为技术示意](clock-test.jpg)

图中右侧三种姿态仅用于检查各层，禁止作为事件时间使用。母版画布 1920 × 2720，透明背景。按从下到上顺序合成背板、钟摆、玻璃反光、钟面、时针、分针、轴帽、木壳。表盘刻度、针和轴帽按母版分辨率重绘，木壳和铜摆从 1672 × 941 的办公室原始图取样放大，材质细节受原图限制。使用原图坐标框 `(431,10,1303,501)` 输出 03，摆锤处于画外。

| 控制 | 参数与基准 | 制作约束 |
|---|---|---|
| 时针、分针 | `hour`、`minute` 共用轴心 (964, 978)，零度向上，顺时针为正 | 每次按原层重新取样，使用绝对角度避免重复旋转积累误差。 |
| 钟摆 | `pendulum` 悬点 (969, 1796)，零度竖直向下，允许 ±10° | 铜摆和摆杆一起旋转，玻璃反光与前框固定。范围仅供技术检查。 |
| 事件时间 | `wall_state(t)` 的 t 为旧钟停住后的事件秒数 | 0 ≤ t < 572 时旧钟双针归零，摆角由调用端锁零。t = 572 切换为新中央标准时间正午，之后按每秒 1/120° 和 1/10° 推进时针和分针。 |
| 后续复用建议 | 镜头 02、03、06 与第 19 段回扣共享同一组图层和相机参数 | 到达信号与画面剪辑时间分开控制。若进入动态制作，摆动用独立相位和振幅，停摆锁零，复动从零相位起步。两套时间分别用文字与暗红、冷蓝标识。 |

**本地交付**　媒体根目录为 `%USERPROFILE%/.codex/visualizations/2026/12/11/01a265a6-9f54-7590-96bd-560e166373e3/task-a-001/`。其中 `r2/clock.ora` 可整组导入，`r2/layers/` 内有 8 张同尺寸 RGBA PNG 和 `rig.json`。单独导入 PNG 时按清单指定轴点。完整本地包为 `TASK-A-001-R2.zip`。仓库保存审片图、生成说明和 [测试结果](checks.txt)。

## 程序检查与复验

本地用 Python 3.12、Pillow 13.0.0 和 NumPy 2.3.5。解压后在 `r2/` 运行以下命令。输出名需为新文件，角度仅作测试。

```powershell
python clock.py --hour 65 --minute -50 --pendulum 10 --out test-pose.png
python verify.py
```

- 已校验 OpenRaster 压缩包、图层顺序、每层像素与合成预览。初次检查发现钟面开孔上移，已修正为与轴心同心的椭圆，并补测盘面和摆窗透明缺口。
- 60 个刻度与 12 个长刻度抽样通过，正午两针尖相对轴心横向误差在 1 像素内。分别施加时针 +65°、分针 −50° 和钟摆 ±10°，每次仅目标层变化，合成差异限于盘面或摆窗。零位复原与整圈复原逐像素一致。
- 按每秒 24 次对 572 秒的等待区间做 13,728 次数值采样，另查信号到达、到达后 60 秒与 12 小时。程序只检查时间标签与双针角度。9 分 32 秒是据同期报道转录的两次正午间隔。[NEWS-005](../../../../shared/archive-catalog/newspapers/NEWS-005.md)
- 02 无字底图与旧图相同。03 核对原轴心与正上方指针。04 无字底图左侧 750 列（含整个墙钟）与旧图逐像素一致。JPEG 另行编码，像素比较取无损 PNG。

## 提示词与生成记录

2026-12-12，作品 A 制作／Codex（GPT-6.3 Astra）。本轮仅 04 调用一次内置 ImageGen 编辑。接口未返回底层图像模型版本与随机种子。无新增采购或付费 API。作品 A 内部审片使用，未引入第三方图片或档案扫描，宋体和微软雅黑使用本机栅格化结果。原始文件、工程和无字工作图在本地媒体包中保存。

| 镜头 | 实际输入与处理 | 输出及状态 |
|---|---|---|
| 02 | 首版 `02-office-clean.png`，沿用首轮提示 1、2，后期追加说明 | `r2/02-office-clean.png` → [02 审片候选](02-office.jpg) |
| 03 | 首轮提示 2 生成的 `exec-37382766-51cd-49e2-ab00-2ba347820410.png`，本轮以 `build.py` 拆层、重绘和合成 | `r2/03-wall-clock-clean.png` → [03 审片候选](03-wall-clock.jpg) |
| 04 | 首版 `04-waiting-clean.png` 作编辑输入，输出 `r2/exec-827b5cb5-6467-44fe-b586-214c2ce6c65a.png`，只合入前景区域 | `r2/04-waiting-clean.png` → [04 试选版](04-waiting.jpg) |

本轮 04 的实际编辑提示词如下。

> Precise local edit of this illustrated 16:9 documentary still. Keep the composition absolutely fixed, including the left window, lamp, the same desk, chain and hand, original camera framing, matte woodcut and sculpted layered paper relief, quiet natural light from the left. Keep the back wall clock exactly as provided at noon. Change only the large pocket watch in the foreground. The pocket watch is a hunter-case watch with its engraved bronze cover just starting to open on its lower hinge. The exquisite engraved lid is still in front of the dial and obscures the center, the pivot and ALL watch hands. Visible just above the top arc of the lid, reveal ONLY a narrow but distinct crescent of ivory enamel dial with fine dark radial tick marks inside the top rim, behind the lid, catching soft window light. Preserve the thumb touching the edge. One dial, one lid, one chain. No other flap below. Absolutely no numerals or writing, absolutely no visible hands or hub on the pocket watch, no readable pocket watch time. Do not add any text.

## 待核与审片结论

- **史料**　NEWS-005 原报扫描、版面及原图权利仍待核。室内布局、灯具、钟表型号、表盖开合方式与手势均为导演示意。具体电报线路未核。画面据 V3.3.2 使用现代转录，未新增怀表读数。
- **技术**　已程序回读 ORA，尚未在目标剪辑或绘图软件中实机导入。旋转轴需按清单指定。指针与铜摆的投影随部件一起转动，连续运动时的侧光一致性、边缘闪烁、遮挡和节奏尚待动态测试。表盖的铰接关系、手指比例及纸雕质感需导演判断。
- **验收**　导演尚未选定 04 版本。两套时间的动态区分、音画配合、手机实机可读性、五人理解测试和公开使用审批均待完成。当前只交付静帧和程序测试，后续制作以导演审片为准。

2026-12-12 导演意见：保留整体美术设计。镜头 04 需明确表现半开的表盖与局部盘缘，补齐可直接下载的独立钟表工程。第三轮验收前暂缓 47 秒动画。
