# B · TASK-B-001 静帧审阅

**V0.2 · 2026-12-12 · 导演部通过**　[导演初审意见](director-review-v0.1.md) · [导演复审结论](director-review-v0.2.md) · [修订说明与技术检查](report.md) · [来源与许可](../asset-manifest.md) · [审阅记录](../sample-review.md)

V0.1 初审结论为「修改后复审」。本轮调整 K01 手腕插片、K02 换算路径、K05 三地共同事件标记。K03 和 K04 沿用原件。[查看 V0.1 画板](https://github.com/szzguiji/time/tree/b1a7e4ec306b0b56acc64e027b6840b668c8768d/video-02-conceptual/production/TASK-B-001/boards)

按 [V0.4.4](../../../director/director-plan-v0.4.4-review.md)、[分镜 V0.3](../../../storyboard/sample-tests-v0.3.md) 和 [视觉规范](../visual-spec.md) 制作。均为导演示意，人物、场景、读数和地图属于内部构造情境；该说明仅供制作审阅，不作为片内字幕。以下是五个独立视觉测试，排列顺序不代表影片的剪辑顺序。点缩略图可看原尺寸。

## K01　两次到达

[![两次到达](preview/K01-two-arrivals.png)](full/K01-two-arrivals.png)

第二格能否看出赶路者在读手表？回看时能否发现杆影变了？

[1920×1080 PNG](full/K01-two-arrivals.png) · [独立 SVG](vector/K01-two-arrivals.svg)

## K02　共同事件

[![共同事件](preview/K02-common-event.png)](full/K02-common-event.png)

两条墨线落在哪里？能否看出两人同时到达？

[1920×1080 PNG](full/K02-common-event.png) · [独立 SVG](vector/K02-common-event.svg)

## K03　地点符与自检勾

[![地点符与自检勾](preview/K03-location-signs.png)](full/K03-location-signs.png)

方形与三角形是否容易区分？勾看起来是谁画的？

[1920×1080 PNG](full/K03-location-signs.png) · [独立 SVG](vector/K03-location-signs.svg)

## K04　地图纸与时间轴纸

[![地图纸与时间轴纸](preview/K04-map-layers.png)](full/K04-map-layers.png)

两张地图上的车站有没有移动？下格两张纸各自表示什么？

[1920×1080 PNG](full/K04-map-layers.png) · [独立 SVG](vector/K04-map-layers.svg)

## K05　一张规则纸，多种天光

[![一张规则纸，多种天光](preview/K05-one-instant.png)](full/K05-one-instant.png)

三扇窗之间是什么关系？能否读成同一瞬间、三个地点？

[1920×1080 PNG](full/K05-one-instant.png) · [独立 SVG](vector/K05-one-instant.svg)

## 复用与复检

- [站台、人物、杆影](src/platform.jsx) · [钟、地点符、卡片、墨线与轴](src/ink.jsx) · [手与笔](src/hands.jsx) · [L1 地图](src/maps.jsx) · [纸窗](src/windows.jsx)
- [原约定](vector/card-original.svg) · [缺字段](vector/card-question.svg) · [尾声补全示意](vector/card-filled.svg) · [影子条 S1](vector/shadow-strip-1.svg) · [影子条 S2](vector/shadow-strip-2.svg)
- [SVG 导出](src/export.jsx) · [Remotion Still 入口](src/stills.jsx) · [渲染脚本](render.mjs) · [检查脚本](check.mjs) · [制品 SHA-256](SHA256SUMS)

从本目录运行。环境为 Node 24、pnpm 11.25.0、Chrome。本机使用 Windows 默认 Chrome 路径，其他安装位置可设置环境变量 `CHROME_PATH` 指向浏览器可执行文件。

```powershell
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run render
pnpm run check
```

首次检查核对仓库内交付物。只需矢量稿时可用 `pnpm run svg`，内容未变的 SVG 不改写。渲染命令会生成 K01、K02、K05 全图和缩图并更新清单。K03、K04 各自的 SVG、全图、缩图均符合原清单时直接复用，文件缺失或校验不符时才重渲该组。可用 `git diff -- SHA256SUMS` 比较版本。不同 Chrome 或平台下的抗锯齿可能产生像素差异。

本工程只注册五个 Still，未定义视频合成。静帧评审通过后才进入 TEST A 动态阶段。
