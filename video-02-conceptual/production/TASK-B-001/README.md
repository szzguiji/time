# TASK-B-001｜70秒开场样片制作包

作品 B / 问题驱动版《九点钟是谁的九点？》。静帧 V0.2 已通过导演部审查。作者已明确批准启动 TEST A，动态预演 V0.1 已在本地输出，待导演审片。

**[TEST A 三版制品与九张代表帧](animatic/README.md)** · [动态技术检查](animatic/report.md) · [盲测记录表](sample-review.md)

**[打开五张画板与手机宽度预览](boards/README.md)** · [技术检查](boards/report.md) · [制品 SHA-256](boards/SHA256SUMS)

## 输入与交付

- [V0.4.4 观众界面修订稿](../../director/director-plan-v0.4.4-review.md)；V0.4.3 及早期版本原样保留。
- [分镜 V0.3](../../storyboard/sample-tests-v0.3.md)：A 70秒；B 20秒、C 25秒仅作后续分镜。
- [timeline.csv](timeline.csv)：A 的 9 段、24fps、1680帧，左闭右开。
- [visual-spec.md](visual-spec.md)：画板、美术、动作及实现约束。
- [asset-manifest.md](asset-manifest.md)：素材来源、状态、拟制资产。
- [sound-design.md](sound-design.md)：音响、静默及输出。
- [sample-review.md](sample-review.md)：静帧/技术/盲测验收表。
- [CODEX-TASK.md](CODEX-TASK.md)：Codex 逐步执行及交付清单。

## 任务范围与门槛

阶段0：核对版本与规范、检查工程；阶段1：五个关键画板及静帧评审（已通过导演部审查）；阶段2：经作者确认后，A 70秒无旁白 animatic，另输出序幕45秒版及静音版；阶段3：5位独立观众试映与回看，修改后复测。B/C 暂不渲染，不做全片脚本/动画，不采购素材，不修改 A、shared 或 main。构造情境在内部控制；片内不出现制作说明、虚构免责声明或史料出处。历史事实数字只在通过核查后使用。

## 检查记录

- 原稿重新打开核对 §2.5、3、4、5、6、7、8、9；恢复0–45秒谜面及45–70秒原稿揭示顺序。
- V0.3、V0.4、V0.4.1、V0.4.2、V0.4.3 原始文件 Git blob 与本地原件逐一比对，保留源文件链。
- 旧概念图纸艺色温、标记、钟针与排版不稳定；只作灵感参考，不作为事实或最终画面。
- 规范来源：仓库 main 最新 WORKFLOW.md、AGENTS.md 与 B 专属 AGENTS.md。当前 PR 基于旧样片分支，尚未合并，Codex 开工先对照 main 的最新规范；不自行合并旧 PR。
- 2026-12-12 已完成静帧渲染、字体与依赖记录、文件及缩略图检查。导演验收、动态、声音和观众理解仍待验证。

- 2026-12-12 根据作者本轮制作指令进入阶段2。独立工程沿用 V0.4.4 观众界面原则。三版视频与音轨仅在制作机，审片及五人盲测待进行。未启动 TEST B/C。
