(() => {
  'use strict';

  const EQ_FREQS = ['31', '62', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'];
  const EQ_PRESETS = {
    flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    vocal: [-1.5, -1, 0, 1.5, 3, 3.5, 3, 1.5, 0, -1],
    bass: [5.5, 4.5, 3, 1, 0, -0.5, 0, 0.5, 1, 1],
    classical: [2.5, 1.5, 0, 0, -0.5, -0.5, 1, 2.5, 3.5, 3],
    jazz: [2, 1.5, 0.5, 1.5, -1, -1, 0.5, 1.5, 2.5, 2],
    rock: [4, 3, 1.5, -1, -1.5, 0.5, 2.5, 3.5, 4, 3.5]
  };

  const I18N = {
    zh: {
      skip: '跳至正文内容',
      'brand.name': '无极播放器',
      'nav.platforms': '四端架构',
      'nav.cinema': '影音内核',
      'nav.music': '高保真音乐',
      'nav.subtitles': 'AI 字幕',
      'nav.sources': 'NAS 与快传',
      'nav.gallery': '真实界面',
      'nav.faq': '边界与说明',
      'hero.status': 'Android · iOS / iPadOS · macOS · Windows 纯原生四端协同',
      'hero.title': '一套原生内核，<br />四端影院与无损声场。',
      'hero.subtitle': '无极播放器（WujiPlayer）告别 Electron 与 WebView 套壳，在四大平台均以系统原生框架构建。融合多套播放引擎与杜比视界 SDR 色彩映射、Anime4K 实时画质增强、端侧 Whisper 语音字幕、10 段参量均衡器黑胶音乐库、自研音频标签写回，以及 NAS / 私有云与令牌保护 Wi-Fi 快传。',
      'hero.ctaPrimary': '查看四端原生规格',
      'hero.ctaRepo': '访问 GitHub 仓库',
      'hero.ctaGallery': '浏览真实界面',
      'hero.metric1.label': '原生四端覆盖',
      'hero.metric1.val': 'Compose / SwiftUI / AppKit / WPF',
      'hero.metric2.label': '多引擎协同',
      'hero.metric2.val': 'EXO / AVPlayer / MF + libVLC + libmpv',
      'hero.metric3.label': '隐私优先',
      'hero.metric3.val': '本地解码 · 本地 Whisper · 云端按需开启',
      'hero.releaseNote': '当前处于公开开发与多端真机验证阶段，正式签名安装包将于版本发布后在 GitHub Releases 提供并附 SHA-256 校验；页面中不提供来源不明的 Debug 或未签名安装包。',
      'stage.tabCinema': '影院内核模拟',
      'stage.tabHifi': '黑胶 Hi-Fi 声场',
      'stage.ctrlDolby': '杜比片源与引擎路由',
      'stage.dolbyNative': '原生 DV (EXO/AVPlayer)',
      'stage.dolbySdr': 'Profile 5 → SDR 映射 (MPV)',
      'stage.dolbyCompat': '兼容基础层 (VLC/EXO)',
      'stage.ctrlQuality': '实时画质增强档位',
      'stage.qDefault': '默认',
      'stage.qSmart': '智能增强',
      'stage.qSharpen': '锐化',
      'stage.qUltra': '极清去色带',
      'stage.qAnime4k': 'Anime4K 高清',
      'stage.ctrlAspect': '统一 6 模式画面比例',
      'stage.bilingualSub': '顶部双语副字幕',
      'stage.aFit': '适应屏幕',
      'stage.aOriginal': '原始尺寸',
      'stage.aFill': '铺满屏幕',
      'stage.aZoom': '裁剪填充',
      'stage.trackTitle': '夜港回响 (Live Studio Master)',
      'stage.trackArtist': '晴日乐队 · 群晖 Audio Station / 本地曲库',
      'stage.coverVinyl': '黑胶唱片',
      'stage.cover3d': '3D 唱机',
      'stage.coverSquare': '方形封面',
      'stage.pauseSpin': '暂停旋转',
      'stage.resumeSpin': '继续旋转',
      'stage.spectrumLabel': '实时 FFT 频谱 & 10 段参量均衡器 (31Hz – 16kHz)',
      'stage.spBars': '柱状',
      'stage.spWave': '波浪',
      'stage.spMirror': '镜像',
      'stage.eqFlat': '平坦',
      'stage.eqVocal': '人声',
      'stage.eqBass': '低音增强',
      'stage.eqClassical': '古典',
      'stage.eqJazz': '爵士',
      'stage.eqRock': '摇滚',
      'platforms.heading': '四端纯原生架构，不拿一套网页壳敷衍任何系统',
      'platforms.lead': '从 Android 手机、平板与 TV 大屏，到 iOS / iPadOS、macOS 原生桌面与 Windows 10/11，各端均采用平台原生 UI 与音频管线，同时保持播放策略、均衡器曲线、标签引擎与数据格式跨端一致。',
      'platforms.tabAndroidSub': '手机 · 平板 · TV 大屏',
      'platforms.tabIosSub': 'iPhone · iPad · 小组件',
      'platforms.tabMacSub': 'SwiftUI + AppKit 原生',
      'platforms.tabWinSub': '.NET 8 + WPF 原生',
      'platforms.specEngines': '视频播放引擎',
      'platforms.specAudio': '音频与高保真管线',
      'platforms.specAi': '端侧 AI 与字幕能力',
      'platforms.specEco': '系统生态与交互特性',
      'cinema.heading': '先读懂片源与屏幕，再决定由谁来解码',
      'cinema.lead': '不同封装、色彩空间与字幕特效没有万金油。无极播放器在播放前探测容器 Profile、设备解码器与显示能力，自动分流至最合适的内核，结束后恢复你的默认偏好。',
      'cinema.dolbyTitle': '杜比视界三路自适应，普通屏幕也不偏色',
      'cinema.dolbyDesc': '面对 Profile 5 / Profile 7 等杜比视界片源，设备原生支持时优先走系统原生杜比路径；在普通 SDR 屏幕上则自动切入 libmpv，配合 libdovi 解析动态元数据并映射至 BT.709 / SDR，尽力避免偏绿、发灰或高光过曝。',
      'cinema.routeProbe': '片源与显示探测',
      'cinema.routeNative': '原生 Dolby Vision',
      'cinema.routeOr': '或',
      'cinema.routeSdr': 'MPV · BT.709 SDR 映射',
      'cinema.routeBase': '兼容基础层回退',
      'cinema.dolbyCaveat': '边界说明：SDR 色彩映射旨在提供可观看且色彩正常的画面，不等同于原生杜比显示效果；Profile 7 当前按 BL + RPU 映射，不重建 FEL 增强层；部分非后向兼容的 Profile 10 AV1 变体仍可能受设备解码器限制。',
      'cinema.eng1': '系统原生硬解通路、原生杜比视界、画中画（PiP）、AirPlay 与更低功耗的日常观影表现。',
      'cinema.eng2': '覆盖多样老旧封装、复杂网络流与原生章节/字幕兼容路径（Android、iOS 与 Windows 端提供）。',
      'cinema.eng3': '杜比动态元数据映射、HDR 色调映射、GPU 实时画质增强（锐化 / 极清去色带 / Anime4K）与完整 ASS 特效排版。',
      'cinema.f1.title': '统一 6 模式画面比例与隔离渲染',
      'cinema.f1.desc': '四端一致提供「适应屏幕、原始尺寸、铺满屏幕、裁剪填充、16:9、4:3」六种画面比例，控制栏与视频层重组隔离，调节画面不抖动、不卡顿。',
      'cinema.f2.title': '智能画质降级与播放优先调度',
      'cinema.f2.desc': '智能增强档综合实际画面尺寸、帧率与设备负载自动选档，持续掉帧时平滑降档；视频播放期间自动暂停后台高负载任务，优先保证流畅与音画同步。',
      'cinema.f3.title': '刷新率节奏匹配与关键帧拖动预览',
      'cinema.f3.desc': '支持 Android 无缝刷新率请求与 Apple ProMotion 120Hz 整数倍节奏匹配（如 24fps 5:5）；拖动进度条上滑可降敏精调，并支持实时关键帧缩略图预览。',
      'cinema.f4.title': '影迷工具箱与剧集海报墙',
      'cinema.f4.desc': 'A–B 片段循环、位置书签、精确跳转、MKV/MP4 章节导航与片头片尾跳过、独立音画与主副字幕校时（音频 ±5 秒 / 字幕 ±10 分钟）、按视频记忆音轨与倍速、TMDB/Kodi NFO 刮削与剧集自动聚合。',
      'music.heading': '把收藏的每一张无损专辑，整理得清清楚楚',
      'music.lead': '不止于顺带听歌。无极播放器拥有独立的无损音乐资料库、不重复洗牌与预缓存队列、10 段参量均衡器、双模式专属应用图标，以及覆盖四端的原生音频标签清洗与写回引擎。',
      'music.p1.title': '9 大可排序模块、不重复洗牌与预缓存',
      'music.p1.desc': '涵盖推荐、所有歌曲、歌单、专辑、艺术家、流派、文件夹、我喜欢与最近播放，可在设置中自由调整模块标签顺序；进入文件夹可一键递归播放全部子目录。采用洗牌袋算法（Shuffle Bag），单轮绝不回到已听或跳过曲目，新一轮开头也避开刚听过的歌曲；播放中自动预缓存接下来 3 首音频及封面歌词。',
      'music.p2.title': '全格式无损解码与 10 段参量均衡器',
      'music.p2.desc': '原生支持 FLAC / ALAC / WAV / MP3 / AAC / OPUS / OGG，并通过独立解码或无头 libmpv 覆盖 APE / WavPack / WMA / TAK / TTA / DSD（DSF / DFF）与整轨 CUE 分轨。提供 31Hz–16kHz 10 段参量均衡器、±6 dB 前级增益、防削波自动衰减、左右声道平衡、9 种实时 FFT 频谱与黑胶 / 3D 唱机皮肤。',
      'music.p3.title': '全域实时歌词与双模式动态图标',
      'music.p3.desc': '支持本地与自定义歌词/封面 API（兼容音流规范，含鉴权、JSON 多候选切换、手动编辑与内嵌「【翻译】」双语解析、单曲偏移记忆），在通知栏、锁屏、macOS 菜单栏、Windows 标题栏与迷你播放栏同步显示实时歌词。提供 1–5 星评分、重复曲目检测、长音频过滤，并可在「影音模式」与「纯音乐模式」动态切换专属应用图标。',
      'music.tagTitle': '四端自研音频标签引擎',
      'music.tagSub': 'Android / iOS / macOS / Windows 均内置 ID3v2、APEv2、FLAC 与 MP4 ilst 编解码器',
      'music.iconVideo': '影音模式',
      'music.iconMusic': '纯音乐模式',
      'music.tagTab1': '读取清洗',
      'music.tagTab2': '安全写回文件',
      'music.tagTab3': '体检与在线补全',
      'music.tagG1': '支持单曲或整张专辑批量修正，应用内修正随时可撤销或一键恢复文件原样。',
      'music.tagG2': '主动写回 MP3 / FLAC / M4A / ALAC 时只改元数据、不动音频帧，写入前自动备份（本机保留 7 天）并记录事务日志。',
      'music.tagG3': '「在线匹配」默认关闭；经知情开启后仅发送标题、歌手、专辑与时长至 iTunes / LRCLIB / MusicBrainz 或自定义接口，永不上传音频文件。',
      'sub.heading': '找不到字幕时，从同目录到端侧语音一气呵成',
      'sub.lead': '内置全自动字幕助手按优先级依次编排已有字幕、在线检索、设备端 Whisper 离线转写与 AI 双语校对，并配合主副双语防遮挡与逐句复读学习模式。',
      'sub.s1.title': '同目录探测 & 容器提取',
      'sub.s1.desc': '优先加载本地及 WebDAV / SMB 远程同目录外挂字幕（SRT / ASS / SSA / WebVTT / TTML），并支持直接从 MKV / MP4 提取内嵌文字轨，保留原生 ASS 排版与 PGS 图形字幕。',
      'sub.s2.title': 'OpenSubtitles / ASSRT 检索',
      'sub.s2.desc': '自行配置 API Key 或 Token 后可按语言、年份与季集搜索，支持可选文件指纹匹配、ASSRT ZIP 解压提取、按视频持久化保存与导出 SRT。',
      'sub.s3.title': '端侧 Whisper 离线识别',
      'sub.s3.desc': '按需下载 SHA-256 校验模型，利用 Android Vulkan/OpenCL、Apple Metal/CoreML 或 Windows whisper.dll 本地提取 16kHz 音频转写；支持前三分钟试跑、指定片段重识别与边播边转写实时字幕。',
      'sub.s4.title': 'AI 校对翻译 & 外语学习',
      'sub.s4.desc': '对接 OpenAI 兼容服务或系统端侧翻译生成双语字幕；提供主副字幕独立垂直位置与字号调节，开启外语学习模式后支持上一句、复读本句、下一句与盲听隐藏字幕。',
      'sub.privacyTitle': '数据边界与硬件提示',
      'sub.privacyText': '本地语音识别与音频提取均在设备端完成，绝不上传音视频文件。启用在线字幕搜索或远程 AI 翻译/校对时，仅向你自行配置的服务发送查询词、可选指纹或待处理字幕文本。识别速度与准确率取决于所选模型、GPU 算力与人声清晰度。',
      'sources.heading': '本地目录、家庭 NAS 与私有云，全线直连',
      'sources.lead': '无需迁移已有片库和曲库，直接接入家庭局域网存储与主流私有云服务；所有凭据在系统安全存储中加密保存，默认优先 HTTPS 与安全重定向策略。',
      'sources.n1.title': '原生 SMB / NAS 局域网直连',
      'sources.n1.desc': '支持自定义端口、Bonjour / mDNS 局域网自动发现、本地回环 Range 代理流畅拖放，以及将 NAS 视频离线复制到本机观看。',
      'sources.n2.title': 'WebDAV 与 .strm 直链解析',
      'sources.n2.desc': '完整支持 PROPFIND 目录浏览、.strm 直链解析、远程同目录外挂字幕自动发现与防跨源凭据泄漏重定向校验。',
      'sources.n3.title': '群晖 Audio Station 深度适配',
      'sources.n3.desc': '支持 15 万级大曲库分页同步与离线快照秒开、单曲原音频下载、主副双线路内网优先自动切换与加密会话复用。',
      'sources.n4.title': '私有云媒体服务器与备用线路',
      'sources.n4.desc': '接入 Emby、Jellyfin、Subsonic / Navidrome 与 Plex 音乐分区及专辑浏览，支持多线路容灾自动切换与本地+云端混合搜索。',
      'sources.n5.title': '四端统一 Wi-Fi 快传 & 二维码跨设备配置迁移',
      'sources.n5.desc': 'Android、iOS、macOS 与 Windows 四端均内置浏览器拖拽 Wi-Fi 快传服务：每次启动生成 128 位随机访问令牌与二维码，支持端口冲突自动回退、空闲超时与大小限制，传完自动刷新媒体库。同时支持通过二维码或同步码在多台设备间快速迁移设置。',
      'gallery.heading': '真实运行界面一览',
      'gallery.lead': '以下均为项目真实开发版应用界面截图（演示片源与音频为项目自制测试素材），点击任意图片可放大查看细节。',
      'gallery.fAll': '全部',
      'gallery.fVideo': '视频与画质',
      'gallery.fSub': '字幕设置',
      'gallery.fMusic': '音乐与黑胶',
      'gallery.fSource': '数据源与 AI',
      'gallery.c1': '平板字幕显示设置 · 主副双语位置与保留片源样式',
      'gallery.c2': '平板横屏连播界面 · 队列、画质与引擎控制栏',
      'gallery.c3': '黑胶音乐播放页 · 实时频谱与歌词队列',
      'gallery.c4': '实时画质增强 · 智能档与 Anime4K 档位',
      'gallery.c5': '视频库多视图 · 文件夹 / 列表 / 缩略图 / 海报墙',
      'gallery.c6': '音乐库混合搜索 · 群晖单曲离线下载',
      'gallery.c7': 'AI 与模型配置 · Whisper 与字幕校对入口',
      'gallery.c8': '文件与连接 · 6 大分类设置与本地/NAS 源',
      'faq.heading': '使用前，了解这些透明边界',
      'faq.q1': '目前可以从哪里获取正式安装包？',
      'faq.a1': '项目目前处于持续开发与四端真机验证阶段，尚未公开分发经过验签的正式二进制版本。首个正式签名版本发布后，将通过 GitHub Releases 提供下载并附 SHA-256 校验值；请勿安装来源不明的 Debug 或未签名安装包。',
      'faq.q2': '无极播放器内置影视或音乐资源吗？使用时必须联网吗？',
      'faq.a2': '本软件是纯粹的本地与个人私有云媒体管理工具，不内置任何影视或音乐版权内容。本地音视频播放、媒体扫描、标签读写与已下载模型的 Whisper 语音识别均可完全离线运行；仅在访问 NAS/私有云、下载模型或主动开启歌词、封面、在线标签补全与远程 AI 字幕服务时才会按需联网。',
      'faq.q3': 'macOS 和 Windows 版的内核与离线 AI 有什么平台差异？',
      'faq.a3': 'macOS 版以 App Sandbox 为分发基线，内置 AVPlayer、MPVKit（LGPL）与 Whisper.cpp（Metal/CoreML），不捆绑也不从包外加载 libVLC 或 llama.cpp（开箱离线翻译依赖 macOS 15+ 系统能力）。Windows 版内置 Media Foundation、LibVLC 与 NAudio，放置官方 libmpv-2.dll 与 whisper.dll（v1.9.5 及以上）后可解锁全格式 mpv 硬解、Anime4K 与离线 Whisper 语音转写。',
      'faq.q4': '所有设备都能开启最高档画质增强或杜比视界直通吗？',
      'faq.a4': '不会强行承诺所有硬件组合一致。解码规格、HDR / 杜比视界原生显示、Dolby Atmos 直通、刷新率切换与 Anime4K / 极清 Shader 的帧率表现高度依赖芯片、GPU、系统策略与片源本身；遇到高负载掉帧或硬件不支持时，播放器会按策略自动降档或平滑回退。',
      'faq.q5': '标签修正会破坏我的无损音乐原文件吗？',
      'faq.a5': '默认情况下，标签自动清洗与手动修正均保存在应用内部，不改动原始音频文件。仅当你主动选择「写入文件」时，才会对 MP3、FLAC、M4A / ALAC 写回元数据，写入过程只修改标签区块、不动音频帧，并先创建 7 天本机备份与事务日志，写入失败或中断可自动恢复。',
      'repo.title': '关注无极播放器项目动态',
      'repo.desc': '在 GitHub 仓库查看最新多端进展、中文/英文完整说明文档，以及后续正式签名版本的发布记录与校验清单。',
      'repo.btnRepo': '前往 smxj1314/wuji-player',
      'repo.btnReleases': '查看 Releases',
      'repo.meta': '四端协同：Android 7.0+ · iOS 17.0+ · macOS 14.0+ · Windows 10/11',
      'footer.copy': '无极播放器（WujiPlayer）· 四端纯原生本地影音与高保真音乐播放器',
      'footer.readmeZh': '中文文档',
      'lightbox.openRaw': '打开原图'
    },
    en: {
      skip: 'Skip to main content',
      'brand.name': 'WujiPlayer',
      'nav.platforms': '4 Platforms',
      'nav.cinema': 'Cinema Engines',
      'nav.music': 'Hi-Fi Music',
      'nav.subtitles': 'AI Subtitles',
      'nav.sources': 'NAS & Cloud',
      'nav.gallery': 'Screenshots',
      'nav.faq': 'Boundaries',
      'hero.status': 'Android · iOS / iPadOS · macOS · Windows Pure Native Suite',
      'hero.title': 'One Native Core.<br />Cinema &amp; Lossless Audio Across Four Platforms.',
      'hero.subtitle': 'Built natively with Jetpack Compose, SwiftUI/AppKit, and .NET 8 WPF — zero Electron, zero WebView wrappers. Combines multi-engine playback with Dolby Vision SDR tone mapping, real-time Anime4K shaders, on-device Whisper subtitles, 10-band EQ vinyl music studio, safe audio tag write-back, and NAS / private cloud streaming.',
      'hero.ctaPrimary': 'Explore 4-Platform Specs',
      'hero.ctaRepo': 'View on GitHub',
      'hero.ctaGallery': 'Real App Screenshots',
      'hero.metric1.label': 'Native UI Everywhere',
      'hero.metric1.val': 'Compose / SwiftUI / AppKit / WPF',
      'hero.metric2.label': 'Multi-Engine Routing',
      'hero.metric2.val': 'EXO / AVPlayer / MF + libVLC + libmpv',
      'hero.metric3.label': 'Privacy-First',
      'hero.metric3.val': 'Local Decode · On-Device Whisper · Opt-in Cloud',
      'hero.releaseNote': 'Currently in active development and multi-device verification. Signed release binaries with SHA-256 checksums will be published via GitHub Releases once ready; no unsigned or debug builds are distributed.',
      'stage.tabCinema': 'Cinema Engine Deck',
      'stage.tabHifi': 'Hi-Fi Vinyl Stage',
      'stage.ctrlDolby': 'Dolby Vision & Engine Routing',
      'stage.dolbyNative': 'Native DV (EXO/AVPlayer)',
      'stage.dolbySdr': 'Profile 5 → SDR Map (MPV)',
      'stage.dolbyCompat': 'Base Layer (VLC/EXO)',
      'stage.ctrlQuality': 'Real-Time Picture Enhancement',
      'stage.qDefault': 'Default',
      'stage.qSmart': 'Smart Auto',
      'stage.qSharpen': 'Sharpen',
      'stage.qUltra': 'Ultra Deband',
      'stage.qAnime4k': 'Anime4K HQ',
      'stage.ctrlAspect': 'Unified 6-Mode Video Aspect',
      'stage.bilingualSub': 'Top Dual Subtitle',
      'stage.aFit': 'Fit',
      'stage.aOriginal': 'Original',
      'stage.aFill': 'Fill',
      'stage.aZoom': 'Crop Zoom',
      'stage.trackTitle': 'Harbor Echoes (Live Studio Master)',
      'stage.trackArtist': 'Sunny Day Band · Synology Audio Station / Local',
      'stage.coverVinyl': 'Vinyl Disc',
      'stage.cover3d': '3D Turntable',
      'stage.coverSquare': 'Square Cover',
      'stage.pauseSpin': 'Pause Spin',
      'stage.resumeSpin': 'Resume Spin',
      'stage.spectrumLabel': 'Live FFT Spectrum & 10-Band Parametric EQ (31Hz – 16kHz)',
      'stage.spBars': 'Bars',
      'stage.spWave': 'Wave',
      'stage.spMirror': 'Mirror',
      'stage.eqFlat': 'Flat',
      'stage.eqVocal': 'Vocal',
      'stage.eqBass': 'Bass Boost',
      'stage.eqClassical': 'Classical',
      'stage.eqJazz': 'Jazz',
      'stage.eqRock': 'Rock',
      'platforms.heading': 'Pure Native Architecture on Every Operating System',
      'platforms.lead': 'From Android phones, tablets, and TVs to iOS/iPadOS, macOS, and Windows 10/11, each client uses native UI and audio pipelines while sharing consistent playback policies, EQ curves, tag codecs, and data schemas.',
      'platforms.tabAndroidSub': 'Phone · Tablet · TV',
      'platforms.tabIosSub': 'iPhone · iPad · Widgets',
      'platforms.tabMacSub': 'Native SwiftUI + AppKit',
      'platforms.tabWinSub': 'Native .NET 8 + WPF',
      'platforms.specEngines': 'Video Playback Engines',
      'platforms.specAudio': 'Audio & Hi-Fi Pipeline',
      'platforms.specAi': 'On-Device AI & Subtitles',
      'platforms.specEco': 'Platform Ecosystem & UX',
      'cinema.heading': 'Inspect Source and Screen First — Then Route the Engine',
      'cinema.lead': 'No single decoder excels at every container, color space, and subtitle format. WujiPlayer probes container profiles, hardware codecs, and display capabilities before playback, routing automatically and restoring your preference afterward.',
      'cinema.dolbyTitle': 'Adaptive Dolby Vision Routing — Even on SDR Displays',
      'cinema.dolbyDesc': 'For Profile 5 and Profile 7 Dolby Vision streams, capable hardware uses native Dolby output. On SDR displays, WujiPlayer routes through libmpv with libdovi dynamic metadata tone mapping to BT.709/SDR to prevent green/purple tint or blown highlights.',
      'cinema.routeProbe': 'Source & Display Probe',
      'cinema.routeNative': 'Native Dolby Vision',
      'cinema.routeOr': 'or',
      'cinema.routeSdr': 'MPV · BT.709 SDR Map',
      'cinema.routeBase': 'Compatible Base Layer',
      'cinema.dolbyCaveat': 'Compatibility note: SDR tone mapping produces watchable, accurate SDR output rather than native Dolby brightness. Profile 7 maps BL + RPU without reconstructing FEL; certain non-backward-compatible Profile 10 AV1 variants may remain unsupported depending on hardware.',
      'cinema.eng1': 'Hardware decode path, native Dolby Vision, Picture-in-Picture, AirPlay, and low-power everyday viewing.',
      'cinema.eng2': 'Broad container compatibility, legacy streams, and fallback subtitle/chapter paths (Android, iOS, Windows).',
      'cinema.eng3': 'Dolby Vision dynamic metadata tone mapping, HDR mapping, GPU shaders (Sharpen / Deband / Anime4K 4.0.1), and full ASS typography.',
      'cinema.f1.title': 'Unified 6-Mode Aspect & Isolated Rendering',
      'cinema.f1.desc': 'Consistent Fit, Original, Fill, Crop Zoom, 16:9, and 4:3 modes across platforms, with recomposition-isolated playback controls for jitter-free adjustments.',
      'cinema.f2.title': 'Adaptive Shader Downgrade & Playback Priority',
      'cinema.f2.desc': 'Smart Enhancement scales to viewport size, frame rate, and GPU headroom — stepping down automatically on sustained frame drops while pausing heavy background jobs during playback.',
      'cinema.f3.title': 'Refresh Rate Matching & Keyframe Seek Preview',
      'cinema.f3.desc': 'Android 11+ seamless refresh-rate requests and Apple 120Hz ProMotion integer cadence matching (e.g., 24fps 5:5), plus fine-grained vertical drag scrubbing and keyframe thumbnail previews.',
      'cinema.f4.title': 'Enthusiast Toolbox & Series Poster Wall',
      'cinema.f4.desc': 'A–B loop, bookmarks, exact time jump, MKV/MP4 chapters & intro/outro skip, independent audio (±5s) and dual subtitle (±10m) sync, per-video track/speed memory, and TMDB/Kodi NFO scraping.',
      'music.heading': 'Lossless Albums & Clean Metadata — Engineered End to End',
      'music.lead': 'Far more than a tacked-on audio tab. WujiPlayer ships a full audiophile music library, non-repeating Shuffle Bag, next-3 prefetch cache, 10-band parametric EQ, dual app icons, and a native 4-platform tag codec & write-back engine.',
      'music.p1.title': '9 Reorderable Modules, Shuffle Bag & Prefetch Cache',
      'music.p1.desc': 'Browse Recommendations, All Tracks, Playlists, Albums, Artists, Genres, Folders (with one-tap recursive folder playback), Favorites, and Recent — reorderable in Settings. Shuffle Bag never repeats heard or skipped songs in a pass and avoids recent tracks on rollover, while prefetching the next 3 tracks, covers, and lyrics.',
      'music.p2.title': 'Hi-Res Lossless Decoding & 10-Band Parametric EQ',
      'music.p2.desc': 'Plays FLAC, ALAC, WAV, MP3, AAC, OPUS, OGG natively and decodes APE, WavPack, WMA, TAK, TTA, DSD (DSF/DFF), and full-disc CUE sheets. Includes 31Hz–16kHz 10-band EQ, ±6 dB preamp, attenuation-only headroom, stereo balance, 9 live FFT visualizers, and vinyl / 3D turntable views.',
      'music.p3.title': 'System-Wide Live Lyrics & Dual Dynamic Icons',
      'music.p3.desc': 'Supports local and custom lyrics/artwork APIs (with auth, JSON candidate switching, manual edit, inline bilingual parsing, and per-track offset), displaying live lyrics in notifications, lock screen, macOS menu bar, Windows title bar, and mini bar. Switch dynamically between Cinema and Music-only app icons.',
      'music.tagTitle': 'Cross-Platform Native Audio Tag Engine',
      'music.tagSub': 'Built-in ID3v2, APEv2, FLAC Vorbis, and MP4 ilst codecs on all four platforms',
      'music.iconVideo': 'Cinema Mode',
      'music.iconMusic': 'Music Mode',
      'music.tagTab1': 'Read & Clean',
      'music.tagTab2': 'Safe Write-Back',
      'music.tagTab3': 'Health Check & Match',
      'music.tagG1': 'Fix single tracks or shared fields across an entire album; in-app overrides can be undone or reset to file defaults anytime.',
      'music.tagG2': 'Optional write-back to MP3, FLAC, and M4A/ALAC rewrites metadata only without touching audio frames, keeping a 7-day local backup and write journal.',
      'music.tagG3': 'Online matching is OFF by default. Once opted in, only title, artist, album, and duration are sent to iTunes, LRCLIB, MusicBrainz, or a custom API — never audio files.',
      'sub.heading': 'From Local Sidecars to On-Device Whisper — One Orchestrated Flow',
      'sub.lead': 'The built-in Subtitle Assistant chains local/remote sidecars, embedded extraction, online search, on-device Whisper transcription, and AI bilingual translation, paired with sentence-level language learning controls.',
      'sub.s1.title': 'Sidecar & Container Extraction',
      'sub.s1.desc': 'Detects local and WebDAV/SMB same-folder subtitles (SRT/ASS/SSA/VTT/TTML) and extracts embedded MKV/MP4 text tracks while preserving native ASS styles and PGS bitmaps.',
      'sub.s2.title': 'OpenSubtitles & ASSRT Search',
      'sub.s2.desc': 'Configure your own API Key or Token to search by language, year, and season/episode with optional hash matching, ASSRT ZIP unpacking, and SRT export.',
      'sub.s3.title': 'On-Device Whisper Transcription',
      'sub.s3.desc': 'Download SHA-256 verified models and transcribe 16kHz audio locally via Android Vulkan/OpenCL, Apple Metal/CoreML, or Windows whisper.dll — with 3-minute preview runs, segment re-runs, and rolling live captions.',
      'sub.s4.title': 'AI Translation & Language Learning',
      'sub.s4.desc': 'Pair OpenAI-compatible services or OS offline translation for dual subtitles with independent vertical positioning, plus Previous/Repeat/Next sentence and blind-listening toggle.',
      'sub.privacyTitle': 'Privacy Boundary & Hardware Note',
      'sub.privacyText': 'Audio extraction and Whisper transcription run entirely on-device — media files are never uploaded. Online subtitle search or remote AI services only receive query text, optional hash, or subtitle lines you explicitly submit. Speed and accuracy depend on model size, GPU, and audio clarity.',
      'sources.heading': 'Local Folders, Home NAS & Private Clouds — Connected Directly',
      'sources.lead': 'Keep your library right where it lives. Credentials are encrypted in platform keystores, with HTTPS-first defaults and cross-origin redirect protection.',
      'sources.n1.title': 'Native SMB2 / SMB3 & LAN Discovery',
      'sources.n1.desc': 'Custom ports, Bonjour/mDNS discovery, local loopback Range streaming for instant seeking, and offline video copying to local storage.',
      'sources.n2.title': 'WebDAV & .strm Direct Links',
      'sources.n2.desc': 'PROPFIND folder browsing, .strm link resolution, remote sidecar subtitle auto-discovery, and credential-safe redirect validation.',
      'sources.n3.title': 'Deep Synology Audio Station Support',
      'sources.n3.desc': 'Paginated sync for 150k+ track libraries with offline instant snapshots, single-track lossless downloads, LAN backup route failover, and encrypted session reuse.',
      'sources.n4.title': 'Emby, Jellyfin, Plex & Subsonic',
      'sources.n4.desc': 'Connect Emby, Jellyfin, Subsonic/Navidrome, and Plex music sections & albums with backup-host auto-failover and unified local+cloud search.',
      'sources.n5.title': 'Unified 4-Platform Wi-Fi Transfer & QR Config Sync',
      'sources.n5.desc': 'Drag and drop MKV/MP4/FLAC/SRT from any browser on Android, iOS, macOS, or Windows. Each session mints a 128-bit access token and QR code with port fallback, idle timeout, and size limits, plus QR/sync-code settings migration across devices.',
      'gallery.heading': 'Real Interface Captures',
      'gallery.lead': 'All screenshots are real development-build captures using custom synthetic test media. Click any image to inspect full resolution.',
      'gallery.fAll': 'All',
      'gallery.fVideo': 'Video & Shaders',
      'gallery.fSub': 'Subtitles',
      'gallery.fMusic': 'Music & Vinyl',
      'gallery.fSource': 'Sources & AI',
      'gallery.c1': 'Tablet Subtitle Display · Dual positioning & original style preservation',
      'gallery.c2': 'Tablet Landscape Playback · Queue, quality, and engine controls',
      'gallery.c3': 'Vinyl Music Player · Live FFT spectrum & lyric queue',
      'gallery.c4': 'Picture Enhancement Menu · Smart Auto & Anime4K presets',
      'gallery.c5': 'Video Library Views · Folder, List, Grid & Poster Wall',
      'gallery.c6': 'Hybrid Music Search · Local + Synology track download',
      'gallery.c7': 'AI & Model Settings · Whisper & Subtitle Correction',
      'gallery.c8': 'Files & Connections · 6-Category Settings, SMB/NAS & Audio Station',
      'faq.heading': 'Transparent Boundaries Before You Start',
      'faq.q1': 'Where can I download official signed installers?',
      'faq.a1': 'WujiPlayer is currently in active development and multi-platform device verification. Once the first signed release is ready, verified installers with SHA-256 checksums will be published on GitHub Releases. Avoid untrusted debug or unsigned binaries.',
      'faq.q2': 'Does WujiPlayer include media content or require internet access?',
      'faq.a2': 'No media is bundled — WujiPlayer is strictly for your own files and personal servers. Local playback, scanning, tag editing, and downloaded Whisper models work 100% offline. Network access is only used when connecting to your NAS/cloud or explicitly enabling online lyrics, tag matching, subtitle search, or remote AI.',
      'faq.q3': 'What are the platform differences on macOS and Windows?',
      'faq.a3': 'macOS ships with App Sandbox enabled, bundling AVPlayer, MPVKit (LGPL), and Whisper.cpp (Metal/CoreML), without bundling external libVLC or llama.cpp (offline translation uses macOS 15+ system APIs). Windows bundles Media Foundation, LibVLC, and NAudio out of the box, and automatically unlocks full mpv/Anime4K and Whisper when official libmpv-2.dll and whisper.dll (>= v1.9.5) are placed alongside the app.',
      'faq.q4': 'Will max-tier shaders and Dolby passthrough work on every device?',
      'faq.a4': 'Hardware capabilities vary. Codec support, native HDR/Dolby Vision, Dolby Atmos passthrough, display refresh switching, and Anime4K frame rates depend on GPU, OS policies, and source streams. WujiPlayer automatically downgrades or falls back smoothly whenever hardware limits are reached.',
      'faq.q5': 'Will audio tag correction ever corrupt my lossless music files?',
      'faq.a5': 'By default, automatic cleanup and manual edits stay inside the app without modifying files. Only when you explicitly choose Write to File are MP3, FLAC, or M4A/ALAC metadata blocks rewritten — audio frames are untouched, backed up locally for 7 days, and protected by a write journal for crash recovery.',
      'repo.title': 'Follow WujiPlayer on GitHub',
      'repo.desc': 'Read the full bilingual documentation, track four-platform progress, and watch GitHub Releases for verified signed builds.',
      'repo.btnRepo': 'Open smxj1314/wuji-player',
      'repo.btnReleases': 'View Releases',
      'repo.meta': '4-Platform Native: Android 7.0+ · iOS 17.0+ · macOS 14.0+ · Windows 10/11',
      'footer.copy': 'WujiPlayer — Pure Native 4-Platform Local Cinema & Hi-Fi Music Player',
      'footer.readmeZh': 'Chinese README',
      'lightbox.openRaw': 'Open Original'
    }
  };

  const PLATFORM_DATA = {
    android: {
      zh: {
        title: 'Android · 手机 / 平板 / Android TV 大屏',
        summary: '以 Jetpack Compose + Kotlin 原生构建，全量共享库支持 16 KB 页大小对齐，三套视频内核协同并内置端侧语音与画质管线。',
        req: 'Android 7.0+ (API 24) · arm64-v8a / armeabi-v7a',
        engines: 'Media3 / ExoPlayer 1.11.1 + libVLC 3.7.7 + libmpv 1.0.0（FFmpeg 8.1 / Anime4K 4.0.1），支持杜比视界自适应路由与 Android 13+ Dolby Atmos 直通 / PCM 回退。',
        audio: '原生及独立解码覆盖 MP3 / FLAC / ALAC / WAV / APE / WavPack / WMA / DSD（DSF / DFF）与 CUE 分轨；10 段参量均衡器、声道平衡、实时频谱、黑胶皮肤与通知栏/锁屏实时歌词。',
        ai: '内置 whisper.cpp v1.9.5（CPU + Vulkan / OpenCL GPU 加速）、LiteRT 音频智能推荐，以及可选按需下载的本地 llama.cpp（Hy-MT2-1.8B）离线字幕翻译。',
        eco: '手机/平板分栏与 Android TV 遥控器方向键焦点控制、桌面音乐小组件、Android 11+ 无缝刷新率匹配、系统画中画（Android 8+）、影音/纯音乐双动态图标。',
        caveat: '兼容性说明：具体硬解规格、HDR / 杜比视界显示、外接 Atmos 功放直通及 GPU 增强帧率取决于设备芯片、系统策略与片源本身。'
      },
      en: {
        title: 'Android · Phone / Tablet / Android TV',
        summary: 'Built natively with Jetpack Compose + Kotlin with 16 KB ELF page-size alignment, three video engines, and full on-device AI subtitle pipelines.',
        req: 'Android 7.0+ (API 24) · arm64-v8a / armeabi-v7a',
        engines: 'Media3 / ExoPlayer 1.11.1 + libVLC 3.7.7 + libmpv 1.0.0 (FFmpeg 8.1 / Anime4K 4.0.1), adaptive Dolby Vision routing, and Android 13+ Dolby Atmos passthrough with PCM fallback.',
        audio: 'Decodes MP3, FLAC, ALAC, WAV, APE, WavPack, WMA, DSD (DSF/DFF), and CUE sheets; 10-band parametric EQ, balance, live FFT spectrum, vinyl UI, and lock-screen/notification live lyrics.',
        ai: 'Bundled whisper.cpp v1.9.5 (CPU + Vulkan/OpenCL GPU), LiteRT acoustic recommendations, and optional on-demand local llama.cpp (Hy-MT2-1.8B) offline subtitle translation.',
        eco: 'Phone, tablet, and TV D-Pad layouts, home screen music widget, Android 11+ seamless refresh rate matching, Picture-in-Picture (Android 8+), and Cinema/Music dual dynamic icons.',
        caveat: 'Compatibility note: Hardware decode limits, HDR/Dolby Vision output, external Atmos receiver passthrough, and GPU shader frame rates depend on device SoC, OS policies, and media streams.'
      }
    },
    ios: {
      zh: {
        title: 'iOS / iPadOS · iPhone 与 iPad 原生端',
        summary: '基于 Swift + SwiftUI + UIKit 纯原生构建，完整对齐 Android 核心能力，并深度融合 WidgetKit、灵动岛、ProMotion 与 Apple Vision。',
        req: 'iOS / iPadOS 17.0+ · arm64',
        engines: 'AVPlayer（VideoToolbox 原生硬解 / HDR / 杜比视界 / AirPlay / PiP）+ DynamicMobileVLCKit 3.6.1 + MPVKit 1.0.0（LGPL 构建，含 libmpv、libplacebo、MoltenVK、dav1d、libdovi、Anime4K 4.0.1）。',
        audio: 'AVAudioEngine 真实 10 段参量均衡器 + Accelerate vDSP 实时 FFT 频谱，APE / WavPack / TAK / TTA / DSF / DFF 自动无感回退至无头 libmpv 管线；支持黑胶 / 3D 唱机 / 9 种频谱。',
        ai: '开箱即用 whisper.cpp v1.8.3（Metal GPU + CoreML 加速），支持边播边转写实时滚动字幕、Apple 端侧语音识别与 iOS 18+ 系统端侧离线翻译回退。',
        eco: '主屏幕音乐小组件与灵动岛实时活动、120Hz ProMotion 整数倍帧率匹配、Apple Vision 人脸感知智能缩略图、Bonjour NAS 发现、AMSMB2 原生 SMB 与双模式动态应用图标。',
        caveat: '平台说明：遵循苹果生态规范与隐私清单，不随应用打包 llama.cpp 运行时；iOS 18 以下版本离线翻译需使用 OpenAI 兼容远程服务。'
      },
      en: {
        title: 'iOS / iPadOS · Native iPhone & iPad Client',
        summary: 'Pure Swift + SwiftUI + UIKit implementation aligned with Android behavior, deeply integrated with WidgetKit, Live Activities, ProMotion, and Apple Vision.',
        req: 'iOS / iPadOS 17.0+ · arm64',
        engines: 'AVPlayer (VideoToolbox / HDR / Dolby Vision / AirPlay / PiP) + DynamicMobileVLCKit 3.6.1 + MPVKit 1.0.0 (LGPL build with libmpv, libplacebo, MoltenVK, dav1d, libdovi, Anime4K 4.0.1).',
        audio: 'AVAudioEngine 10-band parametric EQ + Accelerate vDSP live FFT spectrum; automatic headless libmpv fallback for APE, WavPack, TAK, TTA, DSF, and DFF; vinyl, 3D turntable, and 9 visualizers.',
        ai: 'Out-of-the-box whisper.cpp v1.8.3 (Metal + CoreML) with rolling live transcription, Apple on-device speech recognition, and iOS 18+ system offline translation fallback.',
        eco: 'WidgetKit music widgets & Live Activities, 120Hz ProMotion cadence matching, Apple Vision face-aware smart thumbnails, Bonjour NAS discovery, native AMSMB2, and dual dynamic app icons.',
        caveat: 'Platform note: Includes App Privacy Manifests; llama.cpp is not bundled with the app, and offline translation relies on iOS 18+ system APIs or OpenAI-compatible remote services.'
      }
    },
    macos: {
      zh: {
        title: 'macOS · 纯原生 AppKit + SwiftUI 桌面端',
        summary: '专为 macOS Sonoma 及以上打造的纯原生桌面客户端（非 Catalyst 套壳），以 App Sandbox 为分发基线，兼顾大屏双栏影音乐趣与桌面快捷键效率。',
        req: 'macOS 14.0+ Sonoma · Apple Silicon & Intel',
        engines: 'AVPlayer（VideoToolbox 硬解 / HDR / AirPlay）+ MPVKit 1.0.0（LGPL，含 libmpv、libplacebo、MoltenVK、libdovi、libass 与 Anime4K 4.0.1），一键无缝切核。',
        audio: '宽屏双栏黑胶 / 3D 唱机全屏音乐页、AVAudioEngine 10 段参量均衡器 + vDSP 实时频谱、顶部菜单栏实时歌词、MacBook 媒体键控制与 APE/WV/DSD 无头 libmpv 解码。',
        ai: '内置 whisper.cpp v1.8.3（Metal + CoreML 加速）离线语音字幕生成，支持 OpenSubtitles / ASSRT 与 OpenAI 兼容 AI 双语翻译，以及 macOS 15+ 系统端侧翻译回退。',
        eco: '完整原生菜单栏与快捷键、拖拽视频/音乐/CUE/字幕即播、右键在访达中显示、窗口置顶、IOKit 防息屏、224pt 分栏 6 大分类设置与 AMSMB2 原生 SMB3。',
        caveat: '沙盒说明：默认开启 App Sandbox 与 Hardened Runtime，仅使用包内签名框架，不捆绑也不从外部加载 libVLC 或 llama.cpp。'
      },
      en: {
        title: 'macOS · Native AppKit + SwiftUI Desktop App',
        summary: 'Genuine native macOS desktop client (not Mac Catalyst) built on App Sandbox baseline with dual-pane audiophile layouts and full desktop ergonomics.',
        req: 'macOS 14.0+ Sonoma · Apple Silicon & Intel',
        engines: 'AVPlayer (VideoToolbox / HDR / AirPlay) + MPVKit 1.0.0 (LGPL: libmpv, libplacebo, MoltenVK, libdovi, libass, Anime4K 4.0.1) with instant engine switching.',
        audio: 'Widescreen dual-pane vinyl/3D turntable player, AVAudioEngine 10-band EQ + vDSP spectrum, macOS menu bar live lyrics, media keys, and headless libmpv decoding for APE/WV/DSD.',
        ai: 'Bundled whisper.cpp v1.8.3 (Metal + CoreML) offline transcription, OpenSubtitles/ASSRT search, OpenAI-compatible bilingual AI translation, and macOS 15+ system offline translation.',
        eco: 'Native menu bar & shortcuts, drag-and-drop media/CUE/subtitles, Reveal in Finder, always-on-top window, IOKit sleep prevention, 6-category split settings, and native AMSMB2.',
        caveat: 'Sandbox note: Ships with App Sandbox and Hardened Runtime enabled; neither libVLC nor llama.cpp is bundled or loaded from outside the app bundle.'
      }
    },
    windows: {
      zh: {
        title: 'Windows · 纯原生 .NET 8 + WPF 桌面端',
        summary: '以 C# 12 + .NET 8 + WPF + Win32 原生打造（非 Electron / WebView 套壳），支持 PerMonitorV2 高分屏感知、DWM 深色标题栏与单实例文件转发。',
        req: 'Windows 10 (19041+) / Windows 11 · x64',
        engines: '开箱内置 Media Foundation + LibVLC 3.0.24（LibVLCSharp 3.10.2）；放置官方 libmpv-2.dll 后自动解锁 D3D11VA 全格式硬解、Anime4K 4.0.1 着色器、HDR 色调映射与杜比视界软解。',
        audio: 'NAudio 2.2.1 真实 10 段参量均衡器 + 64 段实时 FFT、9 种 DrawingContext 频谱 + 3 种氛围粒子滤镜、窗口标题栏实时歌词、SMTC 系统媒体控制与耳机媒体键。',
        ai: '内置 MKV/MP4 内嵌文字字幕提取、OpenSubtitles / ASSRT 与 OpenAI 兼容 AI 翻译；放置 whisper.dll（v1.9.5 及以上，带结构体指纹校验）解锁端侧实时/离线语音转写。',
        eco: '虚拟化海报墙/网格/文件夹视图、完整 Unihan 中文拼音检索、进度条关键帧缩略图预览、防休眠与真实笔记本电量显示、四端一致 Wi-Fi 快传与音频标签引擎。',
        caveat: '可选运行库说明：libmpv-2.dll、whisper.dll 与 llama.cpp 运行时按需放置于程序目录即可自动激活，未放置时对应高级项优雅隐藏。'
      },
      en: {
        title: 'Windows · Native .NET 8 + WPF Desktop App',
        summary: 'Pure C# 12 + .NET 8 + WPF + Win32 desktop client (zero Electron or WebView) with PerMonitorV2 DPI awareness, DWM dark title bar, and single-instance forwarding.',
        req: 'Windows 10 (19041+) / Windows 11 · x64',
        engines: 'Built-in Media Foundation + LibVLC 3.0.24 (LibVLCSharp 3.10.2); drop in official libmpv-2.dll to unlock D3D11VA decoding, Anime4K 4.0.1 shaders, HDR tone mapping, and Dolby Vision software decode.',
        audio: 'NAudio 2.2.1 10-band parametric EQ + 64-band live FFT, 9 DrawingContext visualizers + 3 ambient filters, window title bar live lyrics, and Windows SMTC media key controls.',
        ai: 'Native MKV/MP4 embedded subtitle extraction, OpenSubtitles/ASSRT search, and OpenAI-compatible AI translation; drop in whisper.dll (>= v1.9.5, layout-verified) for offline & live speech captions.',
        eco: 'Virtualized poster/grid/folder views, full Unihan pinyin search, seek keyframe thumbnails, sleep prevention & laptop battery readout, token-protected Wi-Fi transfer, and native tag engine.',
        caveat: 'Optional runtimes: libmpv-2.dll, whisper.dll, and llama.cpp DLLs activate automatically when placed beside WujiPlayer.exe; absent runtimes gracefully hide dependent actions.'
      }
    }
  };

  const DOLBY_SCENARIOS = {
    native: {
      zh: {
        engine: 'EXO / AVPlayer · HW',
        color: 'Native Dolby Vision',
        desc: '设备屏幕与解码器均支持当前杜比视界 Profile：直通系统原生杜比渲染管线，保留高动态峰值亮度与低功耗硬件解码。'
      },
      en: {
        engine: 'EXO / AVPlayer · HW',
        color: 'Native Dolby Vision',
        desc: 'Display and hardware decoder support the Dolby Vision profile: routed through the native Dolby pipeline for full HDR luminance and power efficiency.'
      }
    },
    'sdr-map': {
      zh: {
        engine: 'libmpv · libdovi GPU',
        color: 'DV P5 → BT.709 SDR',
        desc: '检测到 Profile 5 杜比视界且当前为 SDR 屏幕：自动切入 libmpv + libdovi 动态元数据映射为 BT.709，避免偏绿或过曝；播完自动恢复原默认引擎。'
      },
      en: {
        engine: 'libmpv · libdovi GPU',
        color: 'DV P5 → BT.709 SDR',
        desc: 'Profile 5 Dolby Vision on an SDR display: automatically switches to libmpv + libdovi dynamic metadata tone mapping to BT.709, then restores your preferred engine afterward.'
      }
    },
    compat: {
      zh: {
        engine: 'EXO / libVLC · Base',
        color: 'HDR10 / SDR Base Layer',
        desc: '当映射管线不可用或片源包含兼容基础层（如 Profile 8.1）：回退至兼容基础层平稳解码，保障正常观影与音画同步。'
      },
      en: {
        engine: 'EXO / libVLC · Base',
        color: 'HDR10 / SDR Base Layer',
        desc: 'When tone mapping is unavailable or the stream carries a backward-compatible base layer (e.g., Profile 8.1): falls back cleanly to stable base-layer playback.'
      }
    }
  };

  const TAG_DEMOS = {
    clean: {
      zh: {
        beforeLabel: '原始损坏标签',
        beforeCode: '03 - ???????? [MV] (GBK mojibake) · Artist feat. Guest',
        afterLabel: '清洗识别结果（不改原文件）',
        afterCode: '海港夜曲 · 晴日乐队 · 《夜港回响》(2024) · Track 03',
        note: '自动读取 MP3 / FLAC / M4A / ALAC 中的标题、专辑歌手、流派与年份，修复乱码、“?”损坏标题、序号前缀与 MV 后缀；同一张专辑不会因客串歌手被拆散。'
      },
      en: {
        beforeLabel: 'Raw Broken Tags',
        beforeCode: '03 - ???????? [MV] (GBK mojibake) · Artist feat. Guest',
        afterLabel: 'Cleaned Display (File Untouched)',
        afterCode: 'Harbor Nocturne · Sunny Day Band · Harbor Echoes (2024) · Track 03',
        note: 'Reads ID3v2, APEv2, FLAC, and MP4 ilst natively, repairing mojibake, "?"-corrupted titles, track prefixes, and MV suffixes while keeping featured-artist albums grouped together.'
      }
    },
    writeback: {
      zh: {
        beforeLabel: '写回前事务保护',
        beforeCode: 'Backup (7-day retention) + Journal → Rebuild ID3v2.4 / FLAC Vorbis / MP4 moov',
        afterLabel: '写回校验通过',
        afterCode: 'Audio frames untouched · APEv2 synced · Media store refreshed',
        note: '主动写入 MP3、FLAC、M4A / ALAC 时只改元数据区、绝不重编码音频；写入前创建本机 7 天备份与日志，校验失败或异常中断自动恢复原文件。'
      },
      en: {
        beforeLabel: 'Transactional Safety Plan',
        beforeCode: 'Backup (7-day retention) + Journal → Rebuild ID3v2.4 / FLAC Vorbis / MP4 moov',
        afterLabel: 'Post-Write Verification Passed',
        afterCode: 'Audio frames untouched · APEv2 synced · Library re-indexed',
        note: 'Rewrites metadata blocks only without touching audio frames. Creates a 7-day local backup and write journal first; any write failure or crash rolls back cleanly.'
      }
    },
    match: {
      zh: {
        beforeLabel: '曲库标签体检扫描',
        beforeCode: '发现 12 首缺失年份/专辑歌手 · 3 首标题形如文件名',
        afterLabel: '知情开启在线匹配后补全空缺',
        afterCode: 'iTunes / LRCLIB / MusicBrainz (1 req/s, 30d cache) → 仅填空缺字段',
        note: '在线匹配默认关闭；经知情开启后仅发送标题、歌手、专辑与时长，不上传音频文件，结果作为应用内修正保存，可逐首撤销或一键恢复。'
      },
      en: {
        beforeLabel: 'Library Tag Health Check',
        beforeCode: 'Found 12 tracks missing Year/Album Artist · 3 filename-like titles',
        afterLabel: 'Opt-in Online Fill (Empty Fields Only)',
        afterCode: 'iTunes / LRCLIB / MusicBrainz (1 req/s, 30d cache) → Confident gaps filled',
        note: 'Off by default. When explicitly enabled, only title, artist, album, and duration are queried — never audio files. Saved as reversible in-app overrides.'
      }
    }
  };

  let currentLang = 'zh';
  let currentPlatform = 'android';
  let currentDolby = 'sdr-map';
  let currentTagDemo = 'clean';
  let currentSpectrumMode = 'bars';
  let eqGains = [...EQ_PRESETS.flat];
  let isSpinning = true;
  let stageMode = 'cinema';
  let rafId = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const glyph = document.getElementById('theme-glyph');
    if (glyph) glyph.textContent = theme === 'dark' ? '☀' : '☾';
    try { localStorage.setItem('wuji-player-theme', theme); } catch (_) {}
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'hero.title') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    renderPlatformDossier(currentPlatform);
    updateDolbyState(currentDolby);
    renderTagDemo(currentTagDemo);
    updatePlaySpinLabel();
    updateSignalPath();

    try { localStorage.setItem('wuji-player-lang', lang); } catch (_) {}
  }

  function renderPlatformDossier(platformKey) {
    currentPlatform = platformKey;
    const data = PLATFORM_DATA[platformKey][currentLang];
    document.getElementById('dossier-title').textContent = data.title;
    document.getElementById('dossier-summary').textContent = data.summary;
    document.getElementById('dossier-req').textContent = data.req;
    document.getElementById('dossier-engines').textContent = data.engines;
    document.getElementById('dossier-audio').textContent = data.audio;
    document.getElementById('dossier-ai').textContent = data.ai;
    document.getElementById('dossier-eco').textContent = data.eco;
    document.getElementById('dossier-caveat').textContent = data.caveat;
  }

  function updateDolbyState(mode) {
    currentDolby = mode;
    const vp = document.getElementById('cinema-viewport');
    const info = DOLBY_SCENARIOS[mode][currentLang];
    if (vp) vp.setAttribute('data-dolby', mode);
    document.getElementById('cinema-engine-badge').textContent = info.engine;
    document.getElementById('cinema-color-badge').textContent = info.color;
    document.getElementById('cinema-route-desc').textContent = info.desc;
  }

  function renderTagDemo(key) {
    currentTagDemo = key;
    const d = TAG_DEMOS[key][currentLang];
    document.getElementById('tag-before-label').textContent = d.beforeLabel;
    document.getElementById('tag-before-code').textContent = d.beforeCode;
    document.getElementById('tag-after-label').textContent = d.afterLabel;
    document.getElementById('tag-after-code').textContent = d.afterCode;
    document.getElementById('tag-detail-note').textContent = d.note;
  }

  function updatePlaySpinLabel() {
    const btn = document.getElementById('hifi-play-toggle');
    if (!btn) return;
    btn.textContent = I18N[currentLang][isSpinning ? 'stage.pauseSpin' : 'stage.resumeSpin'];
    btn.setAttribute('aria-pressed', String(isSpinning));
  }

  function updateSignalPath() {
    const maxBoost = Math.max(0, ...eqGains);
    const headroom = maxBoost > 0 ? (-maxBoost).toFixed(1) : '0.0';
    const el = document.getElementById('hifi-signal-path');
    if (el) {
      el.textContent = currentLang === 'zh'
        ? `信号路径: FLAC 96kHz/24-bit → 10段参量 EQ (防削波衰减 ${headroom} dB) → 24-bit PCM 输出`
        : `Signal Path: FLAC 96kHz/24-bit → 10-Band EQ (Headroom ${headroom} dB) → 24-bit PCM Output`;
    }
  }

  function buildEqSliders() {
    const container = document.getElementById('eq-bars');
    if (!container) return;
    container.innerHTML = '';
    EQ_FREQS.forEach((freq, idx) => {
      const band = document.createElement('div');
      band.className = 'eq-band';

      const val = document.createElement('span');
      val.className = 'eq-val';
      val.id = `eq-val-${idx}`;
      val.textContent = `${eqGains[idx] >= 0 ? '+' : ''}${eqGains[idx].toFixed(1)}`;

      const input = document.createElement('input');
      input.className = 'eq-slider';
      input.type = 'range';
      input.min = '-6';
      input.max = '6';
      input.step = '0.5';
      input.value = String(eqGains[idx]);
      input.setAttribute('aria-label', `${freq} Hz`);
      input.addEventListener('input', () => {
        eqGains[idx] = parseFloat(input.value);
        val.textContent = `${eqGains[idx] >= 0 ? '+' : ''}${eqGains[idx].toFixed(1)}`;
        document.querySelectorAll('#eq-preset-chips .chip').forEach((c) => c.classList.remove('is-active'));
        updateSignalPath();
        if (prefersReducedMotion || !isSpinning) drawSpectrumFrame(0);
      });

      const label = document.createElement('span');
      label.className = 'eq-freq';
      label.textContent = freq;

      band.append(val, input, label);
      container.appendChild(band);
    });
  }

  function syncEqSliders() {
    const sliders = document.querySelectorAll('.eq-slider');
    sliders.forEach((s, idx) => {
      s.value = String(eqGains[idx]);
      const val = document.getElementById(`eq-val-${idx}`);
      if (val) val.textContent = `${eqGains[idx] >= 0 ? '+' : ''}${eqGains[idx].toFixed(1)}`;
    });
    updateSignalPath();
    if (prefersReducedMotion || !isSpinning) drawSpectrumFrame(0);
  }

  function drawSpectrumFrame(timeMs) {
    const canvas = document.getElementById('spectrum-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 36;
    const t = timeMs * 0.0024;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const cyanColor = isLight ? '#007ca3' : '#38d6ee';
    const warmColor = isLight ? '#9a6918' : '#f2dab0';

    const magnitudes = [];
    for (let i = 0; i < bars; i++) {
      const eqIdx = Math.min(9, Math.floor((i / bars) * 10));
      const eqBoost = (eqGains[eqIdx] + 6) / 12; // 0..1
      const baseWave = isSpinning && !prefersReducedMotion
        ? 0.32 + 0.24 * Math.sin(t * 1.9 + i * 0.42) + 0.16 * Math.cos(t * 2.8 - i * 0.27)
        : 0.36 + 0.12 * Math.sin(i * 0.55);
      const shaped = Math.max(0.08, Math.min(0.95, baseWave * (0.55 + eqBoost * 0.8)));
      magnitudes.push(shaped);
    }

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, warmColor);
    grad.addColorStop(0.55, cyanColor);
    grad.addColorStop(1, '#7a9dff');

    if (currentSpectrumMode === 'bars') {
      const gap = 4;
      const bw = (w - gap * (bars + 1)) / bars;
      ctx.fillStyle = grad;
      magnitudes.forEach((m, i) => {
        const bh = Math.max(4, m * (h - 14));
        const x = gap + i * (bw + gap);
        const y = h - bh - 4;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 3);
        ctx.fill();
      });
    } else if (currentSpectrumMode === 'mirror') {
      const gap = 4;
      const bw = (w - gap * (bars + 1)) / bars;
      const mid = h / 2;
      ctx.fillStyle = grad;
      magnitudes.forEach((m, i) => {
        const half = Math.max(3, m * (h * 0.42));
        const x = gap + i * (bw + gap);
        ctx.beginPath();
        ctx.roundRect(x, mid - half, bw, half * 2, 3);
        ctx.fill();
      });
    } else {
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      magnitudes.forEach((m, i) => {
        const x = (i / (bars - 1)) * w;
        const y = h - 10 - m * (h - 22);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = isLight ? 'rgba(0, 124, 163, 0.14)' : 'rgba(56, 214, 238, 0.14)';
      ctx.fill();
    }
  }

  function startSpectrumLoop() {
    if (rafId !== null) return;
    const step = (ts) => {
      if (stageMode !== 'hifi' || !isSpinning || prefersReducedMotion) {
        rafId = null;
        drawSpectrumFrame(ts);
        return;
      }
      drawSpectrumFrame(ts);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  function stopSpectrumLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function wireChipGroup(containerId, attr, onSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('button.chip');
      if (!btn || !container.contains(btn)) return;
      container.querySelectorAll('button.chip').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      onSelect(btn.getAttribute(attr));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Restore preferences
    let savedTheme = 'dark';
    let savedLang = 'zh';
    try {
      savedTheme = localStorage.getItem('wuji-player-theme') || 'dark';
      savedLang = localStorage.getItem('wuji-player-lang') || 'zh';
    } catch (_) {}

    buildEqSliders();
    applyTheme(savedTheme);
    applyLanguage(savedLang);
    drawSpectrumFrame(0);

    // Header toggles
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      drawSpectrumFrame(performance.now());
    });

    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });

    const mobileToggle = document.getElementById('mobile-toggle');
    const primaryNav = document.getElementById('primary-nav');
    mobileToggle?.addEventListener('click', () => {
      const open = primaryNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    primaryNav?.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        primaryNav.classList.remove('is-open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    // Dual-Stage Mode Tabs
    document.querySelectorAll('[data-stage-mode]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextMode = tab.getAttribute('data-stage-mode');
        stageMode = nextMode;
        document.querySelectorAll('[data-stage-mode]').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        const cinemaPanel = document.getElementById('panel-cinema');
        const hifiPanel = document.getElementById('panel-hifi');
        if (nextMode === 'cinema') {
          cinemaPanel.hidden = false;
          hifiPanel.hidden = true;
          stopSpectrumLoop();
        } else {
          cinemaPanel.hidden = true;
          hifiPanel.hidden = false;
          drawSpectrumFrame(performance.now());
          if (isSpinning && !prefersReducedMotion) startSpectrumLoop();
        }
      });
    });

    // Dual App Icon Switcher (Video <-> Music)
    document.querySelectorAll('[data-app-icon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const iconType = btn.getAttribute('data-app-icon');
        document.querySelectorAll('[data-app-icon]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const src = iconType === 'music' ? 'images/logo-music.png' : 'images/logo.png';
        const headerIcon = document.getElementById('header-brand-icon');
        if (headerIcon) headerIcon.src = src;
      });
    });

    // Cinema Interactive Controls
    wireChipGroup('dolby-chips', 'data-dolby', (val) => updateDolbyState(val));
    wireChipGroup('quality-chips', 'data-quality', (val) => {
      document.getElementById('cinema-viewport')?.setAttribute('data-quality', val);
    });
    wireChipGroup('aspect-chips', 'data-aspect', (val) => {
      document.getElementById('cinema-viewport')?.setAttribute('data-aspect', val);
    });
    document.getElementById('toggle-bilingual-sub')?.addEventListener('change', (e) => {
      document.getElementById('cinema-sub-top')?.classList.toggle('is-hidden', !e.target.checked);
    });

    // Hi-Fi Interactive Controls
    wireChipGroup('cover-style-chips', 'data-cover-style', (val) => {
      document.getElementById('turntable-wrap')?.setAttribute('data-cover-style', val);
    });
    wireChipGroup('spectrum-mode-chips', 'data-spectrum', (val) => {
      currentSpectrumMode = val;
      drawSpectrumFrame(performance.now());
    });
    wireChipGroup('eq-preset-chips', 'data-eq', (preset) => {
      if (EQ_PRESETS[preset]) {
        eqGains = [...EQ_PRESETS[preset]];
        syncEqSliders();
      }
    });

    document.getElementById('hifi-play-toggle')?.addEventListener('click', () => {
      isSpinning = !isSpinning;
      document.getElementById('vinyl-platter')?.classList.toggle('is-spinning', isSpinning);
      document.getElementById('turntable-wrap')?.classList.toggle('is-paused', !isSpinning);
      updatePlaySpinLabel();
      if (isSpinning && stageMode === 'hifi' && !prefersReducedMotion) {
        startSpectrumLoop();
      } else {
        stopSpectrumLoop();
        drawSpectrumFrame(performance.now());
      }
    });

    // Platform Dossier Tabs
    document.querySelectorAll('.platform-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-platform');
        document.querySelectorAll('.platform-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderPlatformDossier(key);
      });
    });

    // Music Tag Studio Demo Tabs
    document.querySelectorAll('[data-tag-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-tag-demo');
        document.querySelectorAll('[data-tag-demo]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderTagDemo(key);
      });
    });

    // Gallery Category Filter
    wireChipGroup('gallery-filter', 'data-filter', (category) => {
      document.querySelectorAll('#gallery-grid .shot-card').forEach((card) => {
        const match = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('is-hidden', !match);
      });
    });

    // Native Lightbox
    const dialog = document.getElementById('shot-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbRaw = document.getElementById('lightbox-raw');
    const lbClose = document.getElementById('lightbox-close');

    document.querySelectorAll('.shot-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-full');
        const cap = btn.getAttribute('data-caption') || '';
        const alt = btn.querySelector('img')?.alt || cap;
        lbImg.src = src;
        lbImg.alt = alt;
        lbCaption.textContent = cap;
        lbRaw.href = src;
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        }
      });
    });

    lbClose?.addEventListener('click', () => dialog.close());
    dialog?.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });
})();
