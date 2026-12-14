# YouTube 去广告 · Loon 测试版

适用于 iOS YouTube App。停用其他 YouTube 去广告插件，保留 DualSubs 并放在本插件之后。需要启用脚本、MitM 和 HTTP/2 解密，证书需受信任。只声明两个 YouTube API 主机。禁用插件即可停止处理。

基于 [Maasea](https://github.com/Maasea/sgmodule) 和 [Giwayla](https://github.com/Giwayla/sgmodule/tree/511f9155f347bdaefc8b6b25368e045c9ecc0923/Script/Youtube) 的 Apache-2.0 代码。独立缓存，保留导航和字幕设置，播放器仅清理广告字段。没有针对 player/ad_break 的专用处理。测试首页翻页、搜索、Shorts、视频播放和自动连播时，请分别记录是否还有广告或播放异常。

本地运行 `node Loon/test.cjs` 检查模拟响应。真机效果取决于客户端版本和接口。
