# 纸飞机运动会 1.0.3 · 激励视频联调工程

本次改动从 1.0.2 安卓工程复制而来。商店版版本号 1.0.3，versionCode 5，原包名 games.paperwind.airsports。未更改已提交的 1.0.2。本工程没有签名私钥、口令、登录令牌或广告媒体凭据。

## 先试玩

运行 `./gradlew :app:assembleLocalDebug`。安装生成的 app-local-debug.apk，桌面名称为「纸飞机·奖励测试」。独立包名 games.paperwind.airsports.rewarddemo。该 APK 不联网，不读取原版存档，不含广告和登录 SDK，不用于提审。点「演示」可选择模拟成功、提前关闭、取消或加载失败，所有奖励只保存在演示版。

- 自由飞行时，点首页头像，向下滑到高级飞行员，选「试飞 1 次」。试用角色选中后在真正投出时消耗一次，退出准备或改折不扣。试用期间仍可用飞行币永久解锁。一次保留一张试飞券，比赛和挑战不消耗。
- 折好飞机，在配平页点「解锁星河涂装」。解锁后本机永久可选。已印照片的机型优先展示照片。改造机型需要保存改造，已有照片要先移除图案才能换涂装。
- 完飞后点「看视频翻倍」。正常结算先到账，成功后再发同额飞行币，含本局任务奖励。不会翻倍积分、签到、徽章或排名。

## 连接测试媒体

使用同一 TapTap 开发者主体进入 [Dirichlet 媒体管理平台](https://ssp.dirichlet.cn/)。请由本人确认主体、核对开户信息和签署协议。新建安卓测试媒体，选择直连 TapADN SDK（非聚合）。用游戏的原包名，创建「结算双倍」「飞行员试飞」「星河涂装」三个激励视频测试推广位。若只支持一个方向，可先选竖屏并实测横竖屏返回。使用后台测试工具，测试位不产生正式收益。

用 JDK 17、Android SDK 35、Build Tools 35.0.0 和项目内 Gradle wrapper。执行 `bash get-tapadn.sh` 从官方资源域名下载直连版 SDK。也可以[手动下载](https://ssp.dirichlet.cn/docs/resource-download/)后放入 `app/libs/dirichlet_ad_5.3.5.13.aar`，核对官方 MD5 `868D450D9379B5045AF3802C8418E4BF`。项目不单独分发第三方广告 SDK 文件。

复制 `private.properties.example` 为 `private.properties`，使用 UTF-8 填入登录配置、开发者名称、联系邮箱和原签名文件路径。也支持同名环境变量。配置广告测试时填写下列字段。

| 变量 | 填写内容 |
| --- | --- |
| ADN_ENABLED | true 才启用广告入口 |
| ADN_MEDIA_ID | 广告媒体 ID，正整数 |
| ADN_MEDIA_NAME | 后台的媒体名称 |
| ADN_MEDIA_KEY | 仅在私有构建环境填写 Android 客户端初始化所需的 Media Key |
| ADN_COINS | 结算双倍推广位 ID |
| ADN_PILOT | 试飞推广位 ID |
| ADN_SKIN | 星河涂装推广位 ID |

不要把配置、签名库或口令提交到版本库。不要在客户端填写平台服务端密钥、回调验签密钥或账号密码。客户端媒体配置会编译进应用。测试媒体设置由 Dirichlet 后台决定。切勿用正式推广位反复测试。未填齐且显式开启时，打包检查会报错。关闭开关时入口隐藏，SDK 不初始化，但 store 仍包含 SDK 依赖。

联调时用 `./gradlew :app:assembleStoreRelease` 生成原签名包，确保登录签名和包名一致。先在专用测试设备验证，不要覆盖有重要进度的设备。政策模板已包含广告和年龄段说明，`app/build/public-policy/index.html` 是构建生成的本地政策。请先核对实际生效日期、第三方数据处理和对外网址，更新线上政策后再用于商店。原线上的 1.0.2 政策没有更改。

## 验证边界

- 商店版仍要求通过登录、实名及防沉迷。只有年龄段明确为 18 才会出现观看入口，未知或未成年隐藏。已有账号未授予年龄段权限可能返回未知。入口由用户主动点选，单独同意后才初始化直连广告，关闭个性化和可选设备信息采集。关闭 OAID 可能降低广告填充。没有广告不影响原有结算。
- 展示成功、播放完成或关闭都不会单独触发发奖。必须收到 onRewardVerify 的真值和关闭事件。跳过、超时、失败、重复或过期回调不发额外奖励。广告关联临时随机标识。奖励存在本机，同设备不同登录账号共享进度。没有服务端发奖，清除数据或卸载后无法跨设备恢复。强杀进程或存储失败可能导致未保存奖励丢失。
- 在项目根目录执行 `node test.cjs` 和 `node test-rewards.cjs`。Java 事件测试见 verification/RewardFlowTest.java。覆盖演示与回调顺序，不代表已验证真实广告填充或收入。
- 正式变现前须核实出版审批、APP 备案、平台准入、隐私告知和广告位审核条件。开放试玩及测试媒体可用不构成正式商业化许可。正式版本须重新打包提审并按实际情况申报广告。不要在未获准的试玩版本里直接开启真实投放。

参考 [接入流程](https://ssp.dirichlet.cn/docs/ssp-guide/)、[客户端调用](https://ssp.dirichlet.cn/docs/dirichlet-sdk/sdk-guide/)、[合规说明](https://ssp.dirichlet.cn/docs/compliance/)、[常见问题](https://ssp.dirichlet.cn/docs/faq/)。
