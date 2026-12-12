# TASK-A-001 · 第三轮审片

2026-12-12 · A 历史叙事版 · V3.3.2 · **第三轮静帧审查通过**。以下保留送审记录。

导演已通过第二轮整体美术方向。本轮审看镜头 04 的表盖开合与钟表分层工程交付。办公室和墙钟沿用 [第二轮审片图](../r2/README.md)。[任务书](../../task-A-001-opening-sample-v3.3.2.md) · [分镜](../../../storyboard/opening-sample-storyboard-v3.3.2.md)

## 镜头 04 · 怀表与等待

[打开 R3 候选图](04-waiting.webp) · [对照 R2](../r2/04-waiting.jpg) · [对照首轮](../04-waiting.jpg)

![R3，雕花铜盖向前翻起，上方露出一小段象牙白盘缘。左后方墙钟保持 12:00。](04-waiting.webp)

下铰链连接倾斜的雕花盖，盖缘亮边与后侧暗缝拉开两层距离。上方只露象牙白刻度弧，针轴与指针被盖住。请导演判断半开的动作是否清楚，以及怀表是否会被误认为给出了具体读数。

**局部检查**　从 R2 无字画面截取 896 × 896 前景，左上角 (768,64)，编辑后仅在表盖和盘缘附近用羽化蒙版合入 R2。对 1920 × 1080 无损 WebP 与解码后的 R2 审片 JPEG 做 RGB 差分，改动包围框为左上 (857,288)、右下 (1395,809)，右下坐标不含在内。框外逐像素一致，含墙钟、原有字幕与来源标识。后景墙钟保持旧芝加哥时间 12:00。两版对照时请留意表盖左侧与表壳的透视关系。

## 钟表工程

[直接下载完整工程 ZIP · 10.43 MB](https://media.githubusercontent.com/media/szzguiji/time/0a697abc2067d1fcc2fc0ac698c4ca17e2627a5d/video-01-history/production/task-a-001-stills/r3/TASK-A-001-clock-R3.zip) · [仓库文件页](TASK-A-001-clock-R3.zip) · [自动测试输出](checks.txt) · [独立控制图示](../r2/clock-test.jpg)

ZIP 的 SHA-256 为 `2bf7238ce1ba98860e9e5c064a5ccbaf05533deb280473bea68d1f84c840a927`。共 15 个文件，包括 `clock.py`、`verify.py`、`rig.json`、`clock.ora`、`layers/` 下 8 张 1920 × 2720 RGBA 图层，以及运行说明、依赖清单与测试记录。沿用 R2 的 ORA 和独立图层。脚本直接读取包内轴点和层序，校验程序可脱离本仓库运行。

解压后进入含 `clock.py` 的目录，按包内 README.md 创建 Python 3.12 环境。已有 Python 和依赖时可直接运行以下命令。

```powershell
python -m pip install -r requirements.txt
python verify.py
python clock.py --elapsed 571.999 --out old.png
python clock.py --elapsed 572 --out central.png
python clock.py --elapsed 632 --out resumed.png
```

`--elapsed` 使用旧芝加哥时间停钟后的事件秒数。命令行输出参照和角度，PNG 只含透明钟体，参照由字幕层标注。手动控制示例为 `python clock.py --pendulum 10 --out swing.png`，手动角度与事件时间互斥。使用新文件名输出。

### 实测结果

本地将交付 ZIP 解压到空目录，复跑校验脚本，检查命令行角度与输出 PNG。解压前后校验输出一致。各姿态直接从原始图层计算。

| 检查 | 结果 |
|---|---|
| 图层与轴心 | ORA 中 8 层及合成图同 PNG 一致。单独转动时针 +65°、分针 −50°、钟摆 ±10°，每次只有目标层改变，复位像素一致。 |
| 停钟 | 以 24 Hz 检查 13,728 个时点及紧邻 572 秒的前一浮点值，旧时间标签、双针和钟摆始终锁在正午零位。 |
| 两个正午 | t = 571.999 和 t = 572 的 PNG 相同。第 572 秒参照切到新中央标准时间 12:00，走时从零开始。 |
| 复动 | 复动后 0.5 秒及 1.5 秒钟摆分别为 +6° 和 −6°。复动 1 分钟后时针 0.5°、分针 6°。复动 1 小时后时针 30°、分针归零。 |
| 速率 | 对完整 12 小时的 43,201 个整秒及亚秒样本验算，时针每 12 小时一圈，分针每小时一圈。 |

9 分 32 秒是旧芝加哥时间正午停钟至新中央标准时间正午到来的间隔。两针只使用信号到达后经过的时长。报道依据见 [NEWS-005](../../../../shared/archive-catalog/newspapers/NEWS-005.md)，原报扫描待核。

## 生成记录与未验收事项

作品 A 制作／Codex，2026-12-12。输入为第二轮 `04-waiting-clean.png` 的局部裁片 `watch-input.png`，内置 ImageGen 编辑一次，原始输出 `exec-ac10019e-922b-406a-878b-663139c3d8f5.png`。经局部调色、蒙版合成与无损输出后选为 R3 候选。原图、蒙版和无字工作图保存在首轮媒体根目录的 `r3/` 下。模型具体版本和种子未返回。沿用原有文字与标识，未采购外部素材。实际提示词如下。

> Edit the supplied square foreground detail in place. Preserve exactly the surrounding paper sculpture fingers, the winding crown and chain, light from the upper left, woodcut detailing, colors and framing. Only change the hinged bronze lid of this pocket watch. It currently looks almost closed. Make it VERY clearly half open: the delicately engraved round front lid projects OUT TOWARD THE VIEWER at about 45 degrees from its fixed bottom hinge. Show it as a distinctly foreshortened tilted ellipse in front of the watch, with its raised upper edge coming toward us, considerable visible thickness, rim glint and a dark wedge-shaped air gap and shadow between the lid and the upright back shell. At the visible side the two metal rims should visibly diverge like a V from the hinge. Reveal just the upper crescent of the actual ivory white enamel face and a few black minute tick marks ABOVE the projecting lid. The lid must occlude the entire central hub and every watch hand, no readable time, no numbers, no letters, no markings except a few fine dark radial ticks on ivory. Maintain one engraved lid, one watch body. This is a physical hinge opening in depth, not a sliding cover. Keep the watch body exactly in place, and the original style and everything else unchanged. Square image.

钟摆振幅 6°、周期 2 秒用于程序演示，实物周期与怀表铰链结构未核。目标软件导入、连续运动的侧光及遮挡、动态声画和观众理解测试仍待验证。第三轮仅交静帧与分层工程，后续动态制作待导演验收。

**导演意见**　通过镜头 02、03、04 R3 与整体美术方向，批准进入[约 10 秒动态技术集成测试](../../task-a-001-motion-test/README.md)。完整 47 秒样片待后续决定。
