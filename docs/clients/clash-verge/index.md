---
title: Clash Verge Rev（Mihomo 内核）使用实验室：配置、分流与排错
description: 教程型实操手册：从官方仓库校验、订阅导入、规则模式与 TUN 虚拟网卡开启，到连接验证与常见异常处理。
category: 网络使用实验室
updatedAt: 2026-12-19
---

## 一、准备条件与软件来源校验

Clash Verge Rev 是目前 Windows、macOS 与 Linux 桌面端生态最活跃的开源代理客户端之一，底层默认搭载 **Mihomo（原 Clash.Meta）** 内核，原生支持 VLESS、Hysteria 2、Trojan、Shadowsocks 与 Snell 等现代协议。在开始配置前，请先确认以下准备条件：

1. **获取正版安装包**：仅从 GitHub 官方发布页（`clash-verge-rev/clash-verge-rev`）下载对应系统架构的安装包（Windows 常规为 `x64-setup.exe`，Apple Silicon Mac 为 `aarch64.dmg`），切勿使用搜索引擎推广位或第三方网盘搬运的未知修改版。
2. **确认已取得有效订阅链接**：订阅链接（YAML 或通用格式）应直接从服务商官网面板复制；导入前建议在浏览器确认本地网络可正常直连，避免因代理嵌套导致下载失败。
3. **关闭冲突软件**：卸载或彻底退出旧版停更的 Clash for Windows、其他 VPN 客户端以及浏览器的独立代理扩展，防止系统端口（默认 `7897`）或代理设置被抢占。

<PearlBrandShowcase variant="editorial" />

## 二、标准操作步骤

<PearlStepGuide
  heading="Clash Verge Rev 从零配置四步流程"
  :steps="[
    {
      title: '切换并确认 Mihomo 内核版本',
      detail: '打开 Clash Verge Rev 后进入左侧「设置（Settings）」→「Clash 内核」，确认当前处于活跃的 Mihomo（Alpha 或最新稳定版）状态。若服务商提供 VLESS Reality 或 Hysteria 2 节点，必须依赖较新的 Mihomo 内核。',
      note: 'Windows 用户若后续需要开启 TUN 模式，建议同时在同一页面点击安装「服务模式（Service Mode）」。'
    },
    {
      title: '导入订阅配置文件并激活',
      detail: '进入左侧「订阅（Profiles）」页面，将服务商面板提供的订阅 URL 粘贴至顶部输入框，点击「导入（Import）」。导入成功后，单击新生成的配置卡片使其高亮选中（激活状态）。',
      note: '若提示连接超时，请先在「设置」中暂时关闭系统代理，确保在直连环境下拉取订阅。'
    },
    {
      title: '核对出站模式为规则（Rule）并测试节点',
      detail: '切换至左侧「代理（Proxies）」页面，确认顶部模式为「规则（Rule）」而非「全局（Global）」。在主策略组中点击右侧的测速按钮（闪电图标）检查各地区节点连通性，并手动选择一个稳定的地区节点。',
      note: '日常使用不建议长期开启全局模式，否则国内网站和网盘下载也会绕道海外并消耗流量。'
    },
    {
      title: '开启系统代理（常规浏览）或 TUN 模式（全终端接管）',
      detail: '返回「设置（Settings）」，开启「系统代理（System Proxy）」开关即可接管主流浏览器流量。若需要让终端命令行（如 Git、npm、Codex CLI）或不支持系统代理的桌面软件走代理，请同时开启「TUN 模式」。',
      note: '开启 TUN 模式前需确保 Service Mode 已显示绿色运行状态。'
    }
  ]"
/>

## 三、结果验证：如何确认分流与代理已正确生效

完成上述四步后，建议按以下两项检查验证配置结果，而不是盲目开始重度使用：

1. **国内直连验证**：打开国内常规网站或测速页面，观察左侧「连接（Connections）」实时列表，确认对应域名的规则命中结果为 `DIRECT`（直连），且未走境外代理节点。
2. **海外与加密 DNS 验证**：打开海外常用服务页面，观察「连接」列表确认其命中代理策略组（如 `PROXY` 或地区分组），且「日志（Logs）」面板中没有频繁刷屏的 `DNS lookup failed` 或 `TLS handshake timeout` 报错。

## 四、异常处理与快速排错

<PearlWarningPanel
  title="Clash Verge Rev 四类高频异常排查"
  :items="[
    '导入订阅提示 Failed to fetch：关闭系统代理后重试；若订阅域名被本地干扰，登录服务商最新线路检测页获取备用订阅域名。',
    '所有节点测速全部 Timeout：首先校准操作系统时钟（误差超过 2 分钟会导致 TLS/VMess 握手失败），其次核对套餐是否过期或流量耗尽。',
    '开启 TUN 模式后本地彻底断网：检查是否未安装 Service Mode，或与本地杀毒软件防火墙、校园网认证客户端发生虚拟网卡冲突。',
    '退出软件后浏览器无法打开任何网页：重新打开 Clash Verge Rev 并正常关闭「系统代理」开关，或检查 Windows「Internet 选项 → 局域网设置」是否残留 127.0.0.1:7897。'
  ]"
/>
