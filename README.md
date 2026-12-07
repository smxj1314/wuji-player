<div align="center">

<img src="docs/images/logo.png" width="120" height="120" alt="无极播放器 WujiPlayer Logo" />

# 无极播放器（WujiPlayer）

**面向 Android、iOS / iPadOS、macOS 与 Windows 的四端纯原生本地影音、杜比兼容与高保真音乐播放器**

*告别 Electron 与 WebView 套壳，四大平台均以系统原生框架构建：融合多套播放内核与杜比视界 SDR 色彩映射、Anime4K 实时画质增强、端侧 Whisper 语音字幕助手、10 段参量均衡器黑胶音乐库、四端自研音频标签清洗与写回，以及 NAS / 私有云与令牌保护 Wi-Fi 快传*

[![Website](https://img.shields.io/badge/Website-产品宣传网页-38D6EE?style=flat-square)](https://smxj1314.github.io/wuji-player/)
[![Platforms](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS%20%7C%20macOS%20%7C%20Windows-F2DAB0?style=flat-square)](#四端纯原生架构矩阵)
[![Engines](https://img.shields.io/badge/Engines-Media3%20%2F%20AVPlayer%20%2F%20MF%20%2B%20libVLC%20%2B%20libmpv-0EA5E9?style=flat-square)](#一多引擎视频播放与杜比视界自适应)
[![Privacy](https://img.shields.io/badge/Privacy-本地优先%20%7C%20云端按需开启-10B981?style=flat-square)](#隐私边界与兼容性说明)

**简体中文** | **[English](README_EN.md)** | **[交互式宣传网页（GitHub Pages）](https://smxj1314.github.io/wuji-player/)**（源码见 [`docs/index.html`](docs/index.html)）

[四端架构](#四端纯原生架构矩阵) · [视频与杜比](#一多引擎视频播放与杜比视界自适应) · [高保真音乐与标签](#二高保真音乐工坊与四端自研标签引擎) · [AI 字幕助手](#三端侧-ai-字幕工作流与外语学习) · [NAS 与快传](#四本地目录nas-私有云与-wi-fi-快传) · [真实界面](#真实运行界面一览) · [发布与隐私说明](#隐私边界与兼容性说明)

</div>

---

<p align="center">
  <img src="docs/images/feature-banner.png" alt="无极播放器 WujiPlayer 品牌横幅" width="88%" />
</p>

## 为什么做无极播放器？

在多设备观影与本地无损听歌场景中，用户常常不得不为视频、无损音乐、NAS 媒体库、AI 语音配字幕和音乐标签修复分别安装多款软件，且在普通 SDR 屏幕上播放杜比视界片源容易出现偏绿、发灰或过曝。

**无极播放器（WujiPlayer）** 坚持 **四端纯原生架构 + 跨平台一致的核心策略**：

- **零 WebView / 零 Electron / 非 Catalyst 套壳**：Android 采用 Jetpack Compose + Kotlin，iOS 与 macOS 采用 SwiftUI + UIKit / AppKit，Windows 采用 .NET 8 + WPF + Win32 原生管线。
- **不靠一套内核硬扛所有片源**：先探测片源 Profile、音轨、字幕与显示能力，在系统原生硬解引擎（Media3 / AVPlayer / Media Foundation）、libVLC 与 libmpv 之间自动择优分流，播放结束后恢复默认偏好。
- **影音与高保真音乐同等用心**：独立无损音乐资料库、不重复洗牌袋（Shuffle Bag）、预缓存下 3 首音频及封面歌词、10 段参量均衡器、黑胶 / 3D 唱机、双模式动态应用图标，以及四端自研音频标签读写引擎。
- **本地优先、透明边界**：本地播放、扫描、标签编辑与已下载模型的 Whisper 语音识别均可完全离线运行；网络数据源、在线标签补全与远程 AI 均由用户知情后按需开启。

---

## 四端纯原生架构矩阵

| 平台 | 最低系统要求 | 原生 UI 与框架 | 视频播放引擎 | 音频与 DSP 能力 | 端侧 AI 与字幕 | 平台特色与边界 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Android** | Android 7.0+ (`API 24`)<br>`arm64-v8a` / `armeabi-v7a` | Jetpack Compose + Kotlin<br>16 KB 页大小对齐 | **Media3 / ExoPlayer 1.11.1**<br>+ **libVLC 3.7.7**<br>+ **libmpv 1.0.0**（FFmpeg 8.1 / Anime4K 4.0.1） | 10 段参量 EQ、防削波、独立解码 APE / WavPack / WMA / DSD（DSF / DFF）、CUE、Atmos 直通/PCM 回退 | `whisper.cpp v1.9.5`（CPU + Vulkan / OpenCL GPU）、LiteRT、可选本地 `llama.cpp`（Hy-MT2-1.8B） | 手机/平板/TV 遥控器焦点、桌面音乐小组件、Android 11+ 无缝刷新率、画中画、通知栏实时歌词、双动态图标 |
| **iOS / iPadOS** | iOS / iPadOS 17.0+<br>`arm64` | SwiftUI + UIKit 原生 | **AVPlayer**（VideoToolbox / HDR / DV / AirPlay / PiP）<br>+ **DynamicMobileVLCKit 3.6.1**<br>+ **MPVKit 1.0.0**（LGPL：libmpv / libplacebo / MoltenVK / dav1d / libdovi / Anime4K 4.0.1） | `AVAudioEngine` 10 段参量 EQ + `vDSP` 实时 FFT 频谱、APE/WV/TAK/TTA/DSD 无头 `libmpv` 回退、黑胶 / 3D 唱机 | `whisper.cpp v1.8.3`（Metal + CoreML）实时滚动字幕、Apple 端侧语音、iOS 18+ 系统离线翻译 | WidgetKit 主屏小组件 & 灵动岛实时活动、120Hz ProMotion 帧率匹配、Vision 人脸感知缩略图、AMSMB2、双动态图标（不含 `llama.cpp`） |
| **macOS** | macOS 14.0+ Sonoma<br>Apple Silicon & Intel | SwiftUI + AppKit 原生<br>（非 Catalyst 套壳） | **AVPlayer**<br>+ **MPVKit 1.0.0**（LGPL，同 iOS 全套组件与 Anime4K 4.0.1） | `AVAudioEngine` 10 段 EQ + `vDSP` 频谱、宽屏双栏黑胶播放页、顶部菜单栏实时歌词、无头 `libmpv` 无损回退 | `whisper.cpp v1.8.3`（Metal + CoreML）、OpenSubtitles / ASSRT、OpenAI 兼容翻译、macOS 15+ 系统离线翻译 | App Sandbox + Hardened Runtime 合规、原生菜单栏与快捷键、拖拽即播、`IOPMAssertion` 防息屏（不捆绑 libVLC 与 `llama.cpp`） |
| **Windows** | Windows 10 (`19041+`) / Windows 11 (`x64`) | .NET 8 + WPF + Win32 原生<br>（非 Electron 套壳） | **Media Foundation** + **LibVLC 3.0.24**<br>+ 可选 `libmpv-2.dll`（D3D11VA / Anime4K 4.0.1 / HDR 映射 / DV 软解） | `NAudio 2.2.1` 10 段参量 EQ + 64 段实时 FFT、9 种 `DrawingContext` 频谱 + 3 种粒子滤镜、窗口标题栏实时歌词 | MKV/MP4 内嵌提取、在线搜字幕、可选 `whisper.dll`（≥ v1.9.5，带布局指纹校验）离线/实时转写 | PerMonitorV2 DPI、DWM 深色标题栏、SMTC 系统媒体控制与媒体键、单实例转发、完整 Unihan 拼音检索 |

---

## 核心功能详解

### 一、多引擎视频播放与杜比视界自适应

- **杜比视界三路自适应路由**：播放前同时检查片源 Profile、设备硬件解码器与屏幕能力。支持原生杜比视界时优先直通原生路径；在普通 SDR 屏幕上自动切换 `libmpv` + `libdovi` 将可解析动态元数据映射至 BT.709 / SDR，尽力避免偏绿、发灰或过曝；映射不可用时回退至兼容基础层。
  > **边界说明**：SDR 色彩映射旨在获得色彩正常、可观看的画面，不等同于原生杜比视界亮度表现；Profile 7 当前按 BL + RPU 映射，不重建 FEL 增强层；部分非后向兼容的 Profile 10 AV1 变体仍受硬件解码器限制。
- **实时画质增强与智能降档**：提供默认、智能增强、锐化、动漫增强、极清去色带、Anime4K 轻量 / 高清档位。智能档结合实际视频画面区域、帧率与设备性能动态择优，持续掉帧时平滑降档；播放视频时自动暂停高耗资源后台任务，优先保证解码与音画同步。
- **统一 6 模式画面比例与渲染隔离**：四端一致提供「适应屏幕、原始尺寸、铺满屏幕、裁剪填充、16:9、4:3」六种画面比例，控制栏与视频渲染层状态隔离，操作不抖动。
- **观影细节工具箱**：
  - 屏幕刷新率匹配（Android 11+ 无缝刷新率请求 / Apple 120Hz ProMotion 整数倍节奏匹配，暂停或切后台自动恢复）
  - 关键帧进度条预览缩略图与拖动上滑降敏微调
  - 视频连播队列（播完停止 / 顺序连播 / 单集循环 / 列表循环）、上一集 / 下一集、A–B 片段循环、位置书签、精确时间跳转、系统画中画、触控锁定、电量时间显示
  - 独立校时：音频偏移 `±5 秒`、主/副字幕偏移 `±10 分钟`（按视频记忆）
  - MKV / MP4 章节导航与片头/片尾跳过、按视频记住音轨 / 字幕轨 / 倍速
  - 视频库四视图（文件夹、列表、缩略图、海报墙）、TMDB 与本地 Kodi NFO 刮削、剧集自动聚合、人脸/曝光感知智能缩略图筛选

### 二、高保真音乐工坊与四端自研标签引擎

- **9 大可排序资料库模块**：包含推荐、所有歌曲、歌单、专辑、艺术家、流派、文件夹、我喜欢与最近播放，可在「设置」中自由调整模块标签排序；进入任意文件夹可一键递归播放当前目录及所有子文件夹曲目。
- **不重复洗牌袋（Shuffle Bag）与预缓存**：一轮随机播放内绝不回到已听或跳过的歌曲，新一轮开头也会避开刚听过的几首；播放期间自动预缓存接下来 3 首歌曲以及后续歌曲的封面与歌词（受音乐缓存上限约束）。
- **无损音频解码与 10 段参量均衡器**：支持 FLAC / ALAC / WAV / MP3 / AAC / OPUS / OGG，以及 APE / WavPack / WMA / TAK / TTA / DSD（DSF / DFF）与整轨 `.cue` 分轨；内置 31Hz–16kHz 10 段参量均衡器、±6 dB 前级增益、防削波自动衰减、左右声道平衡、音频信号路径透视面板、9 种实时 FFT 频谱可视化与黑胶唱片 / 3D 唱机 / 方形封面皮肤。
- **全域实时歌词与音乐增强**：
  - 支持本地与自定义歌词/封面 API（兼容音流规范，含 Authorization 鉴权、JSON 多候选切换、手动编辑回传、内嵌「【翻译】」双语解析与单曲偏移记忆）
  - 通知栏、锁屏、macOS 菜单栏、Windows 标题栏与迷你播放栏实时同步歌词（宽屏迷你栏直接支持喜欢、收藏与循环切换）
  - 支持 1–5 星评分（5 星自动同步喜欢）、重复歌曲检测、长音频过滤、「喜欢」声学相似漫游、分列表播放模式记忆与播完当前曲目定时停止
- **双模式动态应用图标**：四端均内置「影音主图标」与「纯音乐专属图标」，按个人使用习惯切换。
- **四端自研音频标签引擎（读取清洗 + 安全写回 + 体检补全）**：
  - 全平台内置 `ID3v2`、`APEv2`、`FLAC Vorbis` 与 `MP4 ilst` 编解码器，自动清洗乱码、问号损坏标题、序号前缀与 MV 后缀，避免客串歌手拆散同一张专辑（默认仅影响显示，不改动文件）。
  - 支持单曲与整张专辑批量手动修正，随时可撤销或恢复文件原样；可由用户主动写回 MP3 / FLAC / M4A / ALAC（只改元数据、不动音频帧，写入前在本机创建 7 天备份并记录事务日志，校验失败或中断自动回滚）。
  - 内置曲库标签体检，快速找出缺失年份/专辑歌手/音轨或乱码曲目；「在线匹配」**默认关闭**，经用户阅读告知并主动开启后，仅将标题、歌手、专辑与时长发往 iTunes、LRCLIB、MusicBrainz 或自定义接口（1 req/s、30 天缓存、仅填空缺），永不上传音频文件。

### 三、端侧 AI 字幕工作流与外语学习

1. **自动探测与提取**：优先加载本地及 WebDAV / SMB 远程同目录外挂字幕（SRT / ASS / SSA / WebVTT / TTML，支持 UTF-8 / UTF-16 / GB18030），并支持从 MKV / MP4 提取内嵌文字轨，保留原生 ASS 特效排版与 PGS 位图字幕。
2. **在线字幕检索**：自行配置 OpenSubtitles / ASSRT API Key 或 Token 后可按语言、年份与季集检索，支持可选文件指纹匹配、ASSRT ZIP 提取与导出 SRT。
3. **端侧 Whisper 离线语音转写**：按需下载带 SHA-256 校验的 Whisper 模型，利用 Android Vulkan/OpenCL、Apple Metal/CoreML 或 Windows `whisper.dll` 本地提取 16kHz 音频转写；支持前三分钟试跑、指定片段重识别、检查点恢复与边播边转写实时滚动字幕。
4. **AI 校对翻译与外语学习模式**：支持对接 OpenAI 兼容服务或系统端侧离线翻译生成双语字幕；主/副字幕独立调节顶部/居中/底部垂直位置与字号；开启外语学习模式后提供「上一句 / 复读本句 / 下一句 / 盲听隐藏字幕」逐句精听控制。

### 四、本地目录、NAS 私有云与 Wi-Fi 快传

- **本地文件夹授权**：支持系统目录授权（Android SAF / Apple Security-Scoped Bookmarks / 桌面拖拽），自行决定哪些目录进入媒体库。
- **SMB2 / SMB3（NAS）**：支持自定义端口、Bonjour / mDNS 局域网自动发现、本地回环 Range 代理随机拖放，以及将 NAS 视频离线复制到本机。
- **WebDAV 与 `.strm`**：支持 PROPFIND 浏览、`.strm` 直链解析、远程同目录外挂字幕自动发现与防跨源凭据泄漏重定向校验。
- **群晖 Audio Station**：支持 15 万级曲库分页同步与离线快照秒开、单曲原音频下载、主副双线路内网优先自动切换与加密会话复用（默认要求 HTTPS）。
- **私有云媒体服务器**：原生接入 **Emby**、**Jellyfin**、**Subsonic / Navidrome** 与 **Plex 音乐分区及专辑浏览**，支持备用线路自动切换与本地+云端混合搜索。
- **四端统一 Wi-Fi 快传 & 跨设备配置迁移**：四端均内置令牌保护（128 位随机 Token + 扫码二维码）局域网浏览器拖拽快传服务，带端口自动回退、空闲超时与大小限制；支持二维码 / 同步码跨设备迁移配置。

---

## 真实运行界面一览

> 以下截图均采集自项目真实开发版本（使用项目自制合成测试视频与音频素材），未包含任何私人媒体或第三方版权内容。

### 平板横屏播放与主副字幕显示设置

<table>
  <tr>
    <td width="50%"><img src="docs/images/tablet-player.webp" alt="平板横屏播放界面" /></td>
    <td width="50%"><img src="docs/images/subtitle-display.webp" alt="平板主副字幕显示设置" /></td>
  </tr>
  <tr>
    <td align="center"><sub>平板横屏连播界面 · 队列、画质与引擎切换栏</sub></td>
    <td align="center"><sub>字幕显示设置 · 主副字幕垂直位置、字号与保留片源样式</sub></td>
  </tr>
</table>

### 视频库、画质增强、黑胶音乐与数据源设置

<table>
  <tr>
    <td width="25%"><img src="docs/images/video-library.webp" alt="本地视频库多视图" /></td>
    <td width="25%"><img src="docs/images/quality.webp" alt="实时画质增强档位" /></td>
    <td width="25%"><img src="docs/images/music-player.webp" alt="黑胶音乐播放页" /></td>
    <td width="25%"><img src="docs/images/music-library.webp" alt="音乐混合搜索与群晖下载" /></td>
  </tr>
  <tr>
    <td align="center"><sub>视频库多视图与筛选</sub></td>
    <td align="center"><sub>实时画质与 Anime4K 档位</sub></td>
    <td align="center"><sub>黑胶唱片与实时频谱</sub></td>
    <td align="center"><sub>本地 + 群晖联合检索下载</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="25%"></td>
    <td width="25%"><img src="docs/images/ai-subtitles.webp" alt="AI 与 Whisper 配置" /></td>
    <td width="25%"><img src="docs/images/data-sources.webp" alt="文件与连接设置" /></td>
    <td width="25%"></td>
  </tr>
  <tr>
    <td></td>
    <td align="center"><sub>AI 供应商、Whisper 与字幕纠正</sub></td>
    <td align="center"><sub>6 大分类设置与 NAS/群晖源</sub></td>
    <td></td>
  </tr>
</table>

---

## 隐私边界与兼容性说明

- **发布状态说明**：本项目目前处于公开开发与四端真机验证阶段，尚未发布经过完整验签的正式二进制安装包。首个正式版本发布后，将在 [GitHub Releases](https://github.com/smxj1314/wuji-player/releases) 提供正式签名安装包与 SHA-256 校验值；请勿安装来源不明的 Debug 或未签名包。
- **不含内置媒体内容**：无极播放器是纯粹的本地与个人私有云影音播放管理工具，不提供、不索引任何第三方影视或音乐资源。
- **离线与联网边界**：
  - 本地播放、媒体扫描、封面/字幕解析、标签读写与已下载模型的本地 Whisper 识别均在设备端离线完成，不上传音视频文件。
  - 访问 NAS / 私有云、下载语音模型，或由用户主动启用在线歌词/封面、在线标签匹配、OpenSubtitles / ASSRT 与远程 AI 服务时，仅向用户所选服务发送对应请求或文本。
  - 凭据与 API Key 均通过平台安全存储（Android Keystore / Apple Keychain / Windows DPAPI）加密保存；WebDAV / Emby / Jellyfin / Subsonic / Audio Station 默认优先 HTTPS。
- **硬件与片源差异**：具体视频解码规格、最高分辨率、HDR / 杜比视界输出、Dolby Atmos 直通、屏幕刷新率切换、GPU Shader 帧率及 Whisper 识别耗时均取决于设备芯片、系统策略、显示器与片源本身。

---

## 宣传网页与本地预览

本仓库 `docs/` 目录即为无极播放器交互式宣传网页（支持深浅色主题、中英文切换、影院三引擎与杜比路由模拟、黑胶与 10 段均衡器实时频谱演示、四端架构档案与截图灯箱），并已配置 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 自动部署至 GitHub Pages：

- 在线地址：<https://smxj1314.github.io/wuji-player/>（在仓库 `Settings → Pages` 中将 Source 设为 **GitHub Actions** 即可自动发布）
- 本地预览：直接克隆本仓库后在 `docs/` 目录启动静态服务（如 `python3 -m http.server 8080 -d docs`）即可在浏览器访问。
