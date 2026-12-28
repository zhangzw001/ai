# 阿齐工作室游戏源码备份

独立目录保留可获取的最新源码，以及明确区分的历史和实验版。此次是 Git 备份，不代表新包已经公开发布。

| 目录 | 内容 |
|---|---|
| [yungen-village](yungen-village/LATEST_RELEASE.md) | 《凡间有仙门》V53 山河问剑，完整构建源码、TapTap/233 运行文件及原有 V49/V50 |
| [paper-plane-sports](paper-plane-sports/README.md) | 《纸飞机运动会》1.0.3 TapADN 接入源码 |
| [sanguo-action](sanguo-action/README.md) | 《三国传》Godot 4 实际游戏、后续云纹斗法演示工程以及最新水墨连招 H5 |
| [paperflight-prototype](paperflight-prototype/README.md) | PaperFlight 较早独立试玩工程与榜单构建页面 |
| [cat-noodle-shop](cat-noodle-shop/README.md) | 《猫猫拉面馆》90 关 H5 源码、离线原版、宣传素材（TapTap 专用包尚未归档） |
| [jelly-hug-isle](jelly-hug-isle/README.md) | 《果冻抱抱岛》鲸鱼派对 H5 源码、全部运行资源、TapTap 打包脚本与关卡测试 |

《三国传》大型资源保留原始 ZIP 无损分卷，游戏脚本与关键场景可直接在 Git 查看；单文件 H5 使用无损 gzip 分卷。在仓库根目录执行 `python3 restore_game_assets.py`，即可按 SHA-256 核验并恢复原始工程资源以及 H5（不覆盖已修改文件）。小型源码、场景、资源保留目录结构。原输入文件名、大小、哈希见 GAME_ARCHIVE_SOURCES.json。

不提交签名私钥、签名口令、账号授权凭据、私有配置、存档或构建缓存。正式平台发布所需资料请在本机私有配置填写。
