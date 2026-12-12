# TEST A 动态预演 V0.1｜九点钟是谁的九点？

作者已授权本轮 TEST A。按 [V0.4.4 §2.8](../../../director/director-plan-v0.4.4-review.md)、[分镜 V0.3](../../../storyboard/sample-tests-v0.3.md)、[九段时间表](../timeline.csv) 与 [声音方案](../sound-design.md) 制作。导演审片、观众盲测均待进行。

## 审片入口

盲测只向观众播放视频。先单独播放序幕并记录回答，再播放完整版。下方画面含揭示，请勿向受试者预先展示。

| 本地文件（相对本目录） | 内容 |
|---|---|
| `out/B-test-A-prologue-v0.1.mp4` | 45 秒，最后一帧为片名 |
| `out/B-test-A-v0.1.mp4` | 70 秒，含两组脚步和纸笔声 |
| `out/B-test-A-muted-v0.1.mp4` | 同画面 70 秒，无音轨 |
| `out/frames/A01.png` 至 `A09.png` | 从完整版解码的九张 1920×1080 代表帧 |
| `out/audio/` | 70 秒双声道 PCM16 混音 mix.wav、分轨 wait.wav、travel.wav、air.wav、paper.wav、pencil.wav 和 cues.json |

视频、音频、全尺寸截图及中间文件保留在制作机，未上传。在其他机器上可按下节生成。[技术报告](report.md) · [本轮媒体校验值](review/media-sha256.txt) · [资产来源](../asset-manifest.md) · [审片记录](../sample-review.md)

## 复现

Windows x64，Node 24.24、pnpm 11.25.0、本机 Chrome 158。默认浏览器路径为 `C:/Program Files/Google/Chrome/Application/chrome.exe`，可用环境变量 `CHROME_PATH` 指定。FFmpeg 与 ffprobe 由锁定的 Remotion Windows 合成包提供，无需全局安装。保留相邻的 boards 和 timeline.csv。以下命令在本目录执行，会重建同名本地输出。

```powershell
pnpm install --frozen-lockfile --ignore-scripts
pnpm run render
pnpm run check
node playback.mjs
```

- 可选 `pnpm run sample` 先生成源帧及构图预览。render 顺序执行 picture、sound、mux。check 更新九张缩图和 results.json。其余 review 记录为本轮实测快照，新跑的命令、校验值、播放记录写入 out。
- [prepare.mjs](prepare.mjs) 校验画板清单，将所需组件临时复制到 .cache，独立解析本工程依赖。[timeline.mjs](timeline.mjs) 校验帧区间。[cast.jsx](cast.jsx) 和 [scenes.jsx](scenes.jsx) 控制人物、笔尖、遮挡、转场与回放。
- [frames.jsx](frames.jsx) 输出转曲 SVG 与帧索引。[entry.jsx](entry.jsx) 用 Remotion 帧号取图，[render.mjs](render.mjs) 生成 H.264 无声母版。[sound.mjs](sound.mjs) 生成五轨和混音，[mux.mjs](mux.mjs) 复制视频流并分别编码两版音频。
- [check.mjs](check.mjs) 对照帧源和封装文件，[playback.mjs](playback.mjs) 以 360px 宽正常速度播放静音版。跨浏览器或编码器版本的二进制哈希可能变化。

## 代表帧 · 360px 宽

| A01 · f108 | A02 · f170 | A03 · f436 |
|---|---|---|
| ![站台浮现](review/A01.png) | ![车站钟](review/A02.png) | ![腕表](review/A03.png) |
| A04 · f699 | A05 · f894 | A06 · f1044 |
| ![空座](review/A04.png) | ![原始约定](review/A05.png) | ![片名](review/A06.png) |
| A07 · f1188 | A08 · f1468 | A09 · f1679 |
| ![各自参照](review/A07.png) | ![第二次杆影](review/A08.png) | ![缺失字段](review/A09.png) |
