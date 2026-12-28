# 果冻抱抱岛 · 鲸鱼派对

2026 年 12 月 28 日 H5 版。包含 24 关鲸鱼派对、每日浪潮赛、96 关海岛闯关和 48 关星夜寻宝，保留每日一题、60 秒闪电赛、双人对战和本地进度。

- [游戏源码与资源](releases/2026-12-28-whale-party/dist)
- [TapTap H5 上传包](releases/2026-12-28-whale-party/TapTap-H5.zip)
- [离线版和平台包构建脚本](releases/2026-12-28-whale-party/build.py)
- [派对与星夜回归测试](releases/2026-12-28-whale-party/tests)

## 玩法

在派对里连起相邻的同色果冻，至少 3 个起消。连 4 个再绕回起点可清除同色，连 5 个或成环会产生闪电果冻。能量满后点击鲸鱼再选一格，发动不耗步数的十字冲浪。完成派对目标并至少剩下 2 步得三星。星夜寻宝需要收齐海星并在目标步数内清场才得三星。

每日浪潮赛以本地日期确定开局，12 步内比总分。第 4 步和第 8 步后各选一次能力，末步充满能量仍能冲浪。换装奖励按派对累计 3、36、72 星解锁。TapTap 原有海岛星数和闪电赛榜单继续独立计分。

## 本地运行和测试

在仓库根目录执行下列命令，需要 Python 3 和 Node.js 18 或更高版本，无需安装第三方包。

```sh
cd jelly-hug-isle/releases/2026-12-28-whale-party
python3 build.py
cd dist
node ../tests/check-party.cjs
node ../tests/check-score.cjs
```

直接打开 `dist/index.html` 可运行游戏。构建脚本在 `build/` 生成离线单文件和 TapTap ZIP，上传包入口为 `dist/index.html`。发布包内只有运行文件。普通浏览器使用本地战绩，平台功能取决于宿主提供的接口。存档按浏览器和站点分别保存。

## 发布文件校验

| 文件 | SHA-256 |
| --- | --- |
| TapTap-H5.zip | `ad44b2092ac23833745a18f7839eba5500de202100bf1976dbc2901db9c5b571` |
| 果冻抱抱岛-鲸鱼派对-H5.html | `7b1ba970e495b434437cdba779105040d279d64438c755d8b53ea7d48820edc1` |

ZIP 的压缩字节可能因 zlib 版本而异。打包时会校验归档中的每个文件与对应源码一致。
