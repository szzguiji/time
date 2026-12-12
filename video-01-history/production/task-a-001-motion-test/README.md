# TASK-A-001 · T1 动态技术集成审片

2026-12-12 · 作品 A · V3.3.2 · **待导演审片**

导演已通过镜头 02、03、04 R3 及整体美术方向，批准本次技术测试。使用[第三轮钟表分层工程](../task-a-001-stills/r3/README.md)和[已通过的办公室底图](../task-a-001-stills/r2/README.md)，测试停钟、双时间参照和复动。[任务书](../task-A-001-opening-sample-v3.3.2.md) · [分镜 03–06](../../storyboard/opening-sample-storyboard-v3.3.2.md)

[带字幕 MP4](https://media.githubusercontent.com/media/szzguiji/time/73c6102dd3fa2672956215c91edd054cedc6eea4/video-01-history/production/task-a-001-motion-test/T1-subtitles.mp4) · [无旁白字幕 MP4](https://media.githubusercontent.com/media/szzguiji/time/73c6102dd3fa2672956215c91edd054cedc6eea4/video-01-history/production/task-a-001-motion-test/T1-graphics.mp4) · [独立动画工程 ZIP](https://media.githubusercontent.com/media/szzguiji/time/73c6102dd3fa2672956215c91edd054cedc6eea4/video-01-history/production/task-a-001-motion-test/T1-project.zip) · [逐帧检查 CSV](frames.csv)

![第 120 帧，旧钟停在正午，新中央标准时间的换算示意推进到 11:55:14](preview.jpg)

两版均为 1920 × 1080、H.264、24 fps、240 帧、10 秒，静音。无旁白字幕版保留场景说明、两套时间文字标签、换算说明及史料出处。带字幕版按 [V3.3.2 脚本](../../script/director-script-v3.3.2.md) 第 01–02 段摘句，时间数字按分镜要求转为阿拉伯数字。测试使用独立时长，未改写原旁白。新增采购为 0。

## 审看片段

| 视频时间 | 帧号，从 0 起 | 动作 |
|---|---|---|
| 0 至 2 秒 | 000–047 | 机位推近 8.5%，墙钟从旧芝加哥时间 11:59:58 接近正午。 |
| 2 至 2.5 秒 | 048–059 | 左侧停在 12:00:00，右侧出现新中央标准时间 11:50:28，保持半秒供对照。 |
| 2.5 至 7.5 秒 | 060–179 | 时间轴以平滑曲线压缩等待间隔，钟摆和双针锁定。第 179 帧右侧为 11:59:59。 |
| 7.5 秒 | 180 | 到达事件第 572 秒，右侧正午信号为 12:00:00，左侧切为新中央标准时间，钟摆在这一帧启动。 |
| 7.5 至 10 秒 | 180–239 | 右侧保留信号时刻，左侧从新正午按实际机械速率继续走时。 |

9 分 32 秒表示两套时间到达正午的间隔。11:50:28 为按报道间隔换算的图示起点。双针只从复动时刻累积走时。依据为项目 [NEWS-005](../../../shared/archive-catalog/newspapers/NEWS-005.md) 的同期报道现代转录，原报扫描待核。

## 复核与运行

- 两版实际解码 480 帧，按帧核对时间戳、控制角度、字幕与标注模板、时间轴游标和摆锤位置。第 048–179 帧的摆锤纹理位移均为 0，整钟亮度平均绝对误差最高约 0.26 个灰度级。两版第 180、181 帧相对停钟位置分别为 −1 和 −3 像素。帧首触发，摆锤按曝光中点取样，第 180 帧中点示意摆角约 0.392°。
- 每行 CSV 同时记录两版。event_s 为旧钟停住后的事件秒，负数代表停钟前。axis 是右侧主读数，片头标题阶段留空。bob_shift_px 为切换附近摆锤纹理位移，向左为负。双针的亚像素运动按机械速率数值检查。工程包解压后复验输出与交付 CSV 一致。
- 使用 Windows 和 Python 3.12，解压 ZIP 后按包内 README.md 安装依赖。运行 `python rig/verify.py` 可核对 R3 源文件，`python render.py` 生成两版视频，`python verify_motion.py` 检查输出。也可将两份已下载视频按原文件名置于工程的 output/ 后直接检查。工程含原始 8 层、ORA、rig.json、钟表程序、场景、渲染和检查脚本、画面裁片与参考 CSV。系统字体按本机授权读取。
- 审片重点为无字幕时能否分辨等待阶段的两套参照，以及复动后右侧固定的信号时刻与左侧实时走时。振幅 6°、周期 2 秒仅为演示设置，历史实物参数未核。正式配音、拟音同步、观众理解测试与完整 47 秒样片仍待后续审批。

导演意见待记录。
