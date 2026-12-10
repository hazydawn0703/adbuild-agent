# 生产部署凭据

## 行为

在交付 PR 中记录对应 PRD。合并后保留 merge commit SHA。部署程序应在实际发布和线上健康检查完成后，为所发布的 SHA 登记 GitHub Deployment 的 `production` 环境和 `success` 状态。工作台采用该状态的 `created_at` 作为上线时间。若发布包含多个提交，部署 SHA 必须包含本次合并提交。仅有 PR 合并或 CI 通过时，生产上线时间留空。

## 验收场景

部署指南明确生产环境、部署 SHA 和成功时间；尚无成功记录时保持未上线。
