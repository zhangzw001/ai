# 阿齐工作室游戏源码备份

2026-12-30 增量整理。按游戏分目录保留已获取的最新交付，以及既有历史版本。Git 归档不代表 TapTap 或 233 已上线。

| 独立项目目录 | 最新已归档交付 |
|---|---|
| [yungen-village](yungen-village/LATEST_RELEASE.md) | 凡间有仙门 V55：完整源码、离线 H5、TapTap/233 包 |
| [paper-plane-sports](paper-plane-sports/README.md) | 纸飞机运动会 V2.3.0 H5、1.9.0 Android APK及 Blender模型、历史安卓源码 |
| [sanguo-action](sanguo-action/releases/hulao-3d/README.md) | 三国传 虎牢风云3D H5，旧 Godot 工程和水墨 H5 |
| [paperflight-prototype](paperflight-prototype/README.md) | PaperFlight 早期独立试玩工程 |
| [cat-noodle-shop](cat-noodle-shop/README.md) | 猫猫拉面馆 夜市巡游 1.1.0 H5、TapTap 包、商店素材 |
| [jelly-hug-isle](jelly-hug-isle/README.md) | 果冻抱抱岛 鲸鱼派对源码、TapTap 包、离线 H5、星夜三星历史版 |
| [marble-treasure-3d](marble-treasure-3d/README.md) | 弹珠夺宝3D 怒海猎王 V4.0 H5 |
| [goose-football](goose-football/README.md) | 这球你也能接？功夫足球 V3 H5，保留 V1/V2 |
| [banquet-chaos](banquet-chaos/README.md) | 别转！我夹菜呢！首版3D H5 |
| [wordspell-duel](wordspell-duel/README.md) | 言出法随 · 万象论道 H5 |
| [elevator-chaos](elevator-chaos/README.md) | 这电梯什么都能装 30关 H5 |

### 玩法实验与视觉概念（不等于正式发布）

- [这猫手真欠](experimental/cat-mischief/README.md)
- [它说是猫干的](experimental/cat-blame/README.md)
- [简易洗练试玩](experimental/refining-demo/README.md)
- [一指御万剑视觉样片](experimental/sword-concept/README.md)（视频，非实机）

### 恢复及使用

在仓库根目录执行 `python3 restore_game_assets.py`：按 SHA-256 校验并无损恢复较大 HTML、APK、原始 ZIP、模型及视频。原本可以直接查看的源码/小型素材不分卷。原文件名、大小及哈希见 GAME_ARCHIVE_SOURCES.json。单文件 H5 含内嵌逻辑和素材，不冒称独立原生工程。既有历史目录不删除。

不提交签名私钥、签名口令、账号授权凭据、私有配置、自测二维码、个人存档或构建缓存。
