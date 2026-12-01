# 临时验收-删除与目录隔离-20261201 · 需求治理

此目录由 RoleUnion 管理。需求、评审和实现记录随 Git 提交保留历史。

文档直接写入关联仓库的默认分支，路径为 RoleUnion/projects/fb02fb2c-fafb-43b9-abee-301d86f515dd/。

评分 = 影响范围等级 × 发生频率等级 × 4（各 1–5 档，最高 100 分）。缺少用户依据时不评分。

plans/<规划版本 ID>/plan.md 保存产品规划，sources.json 保存原始内容和来源。

requirements/<需求 ID>/requirement.md 保存产品需求，record.json 保存依据与处理记录。

prds/<PRD ID>/versions/<版本 ID>.md 保存每版 PRD，record.json 保存完整版本、证据与评审。

index.json 标明当前规划版本、文件路径，以及需求、候选改动与 PRD 的对应关系。所有文本为 UTF-8。

参考 https://github.com/Fission-AI/OpenSpec 的仓库内规格与改动记录模式。
