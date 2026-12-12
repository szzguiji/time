# TASK-A-001-T1.1 极简文字动态测试

2026-12-12 · 作品 A · V3.3.2 · 待导演审片

[正式任务](../../task-a-001-t1-1-minimal-text.md) · [导演决定](../../director-decision-no-on-screen-notes-2026-12-12.md) · [T1 基线](../README.md) · [技术检查](technical-checks.md) · [逐帧结果](frames.csv) · [文字审计](visible-text-audit.csv)

两版各 10 秒，1920 × 1080，24 fps，240 帧，H.264，静音。建议先看左栏无旁白字幕版，再对照右栏。重点看 F179 与 F180 之间的标签和钟摆，以及片尾剩下的刻度能否清楚表达两个正午的间隔。帧号和版本名只印在拼图外框上。

![左右分别为无旁白字幕版和带字幕版，取自两份实际 MP4](preview-contact-sheet.png)

## 交付位置

本机仓库外媒体目录为 `%USERPROFILE%\.codex\visualizations\2026\12\11\01a265a6-9f54-7590-96bd-560e166373e3\task-a-001\motion-test-t1-1\`。两份视频和工程包均保存在该目录根部，未随 PR 上传。异机可从 PR 文件和已有 T1 工程复现。

| 文件 | 内容 |
|---|---|
| `T1.1-graphics.mp4` | 时间参照、读数、刻度端点及 9分32秒 |
| `T1.1-subtitles.mp4` | 同一批基础帧叠加三句旁白字幕 |
| `T1.1-project.zip` | 渲染与检查脚本、R3 八层 PNG 和 ORA、钟表程序、办公室与纸面、T1 参考 CSV、依赖清单及本次审片记录 |
| `project/output/` | 本次渲染工作副本、12 张原尺寸节点图和 8 张全帧缩略拼图 |

## 变更与时间关系

使用基础提交 `e62e3be` 的 [T1-project.zip](../T1-project.zip)。[场景程序](scene.py) 保留 T1 的采样、R3 旋转中心、合成顺序、纸张纹理、机位推近与时间轴曲线。原有办公室底图含桌上怀表，未插入独立怀表镜头。未新增美术素材、视差运动或付费项目。

仅调整文字及其版式。去掉日期、说明、史料来源、状态词、片头标题、重复解释和相关分隔线。文字统一从 `lettering()` 输出。左下标明墙钟参照，右侧刻度下给出两端读数与间隔。右侧大读数只在 F048–203 出现，避免复动后与墙钟出现两个不同的当前读数。无片名、片尾卡或角标。

| 帧号（含首尾） | 审片要点 |
|---|---|
| 000–047 | 推近至停钟位置，旧芝加哥时间由 11:59:58 接近正午。 |
| 048–059 | 双针与摆锤锁定，墙钟 12:00:00，中央标准时间 11:50:28。 |
| 060–179 | 只压缩右侧的等待过程，F120 为 11:55:14，F179 为 11:59:59。 |
| 180–203 | F180 即 7.5 秒处，中央标准时间到正午，墙钟切换参照，钟摆同帧复动。 |
| 204–239 | 右侧只保留刻度及间隔，左侧按实际速率走到 12:00:02。 |

9分32秒是两套时间分别到达正午的间隔，旧钟在这段时间内没有累积走时。11:50:28 是按该间隔回推的读数。内部证据仍见 [NEWS-005](../../../../shared/archive-catalog/newspapers/NEWS-005.md)，原报扫描待核。保留[办公室记录](../../task-a-001-stills/r2/README.md)和 [R3 来源](../../task-a-001-stills/r3/README.md)。室内陈设未核实为历史原貌，6° 和 2 秒为技术演示设置。

字幕沿用 T1 对 [V3.3.2 第 01–02 段](../../../script/director-script-v3.3.2.md)的摘句及阿拉伯数字写法。F000–071、F072–179、F180–239 各一句。旁白稿、导演方案和正式时间轴均未改动。

## Windows 复现

使用 Python 3.12。准备已获许可的系统字体 `msyh.ttc`、`simsun.ttc`、`cambria.ttc`，默认读取 `C:/Windows/Fonts`，或设置环境变量 `CLOCK_FONTS`。工程不分发字体。使用正常模式运行 Python，勿使用 `-O`。

1. 解压独立 ZIP 后进入解压目录。也可从本 PR 的本目录运行下列命令，先确保上级目录有通过 Git LFS 取得的完整 T1 工程包。目标必须是尚不存在的仓库外目录。

```powershell
python -X utf8 prepare.py "$env:USERPROFILE\Videos\T1-1-rebuild"
Set-Location "$env:USERPROFILE\Videos\T1-1-rebuild"
```

2. 在工程根目录执行下列命令。已有对应依赖时可跳过安装。若只复验交付视频，先将两份 MP4 原名复制到 `output/`，跳过渲染。渲染将替换该目录内同名输出。

```powershell
python -m pip install -r requirements.txt
python -X utf8 rig/verify.py
python -X utf8 render.py
python -X utf8 verify_motion.py
```

3. 如需与原视频逐帧对比，另运行 `python -X utf8 compare.py D:/code/time/video-01-history/production/task-a-001-motion-test`，按本机仓库位置调整参数。该目录内需有 T1 两份完整 MP4。报告和预览均写入 `output/`。

## 待验收

导演仍需确认无字幕时的理解、右侧留白和读数退场节奏。未进行独立观众测试、异机字体与播放器测试或公开发行授权复审。全帧技术检查不代替人工逐帧终审。本次止于 T1.1，未开始 47 秒样片、配音、音效或后续章节。
