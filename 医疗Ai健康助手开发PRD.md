# AI 医疗助手 — 产品需求文档 (PRD)

> 版本：v1.0.0  
> 更新日期：2026-07-14  
> 技术栈：React 19 + Vite 8 + Node.js (Express) / Vercel Serverless Functions  
> AI 模型：智谱 GLM-4-Flash（文本）+ GLM-4V（视觉）

---

## 目录

1. [产品概述](#1-产品概述)
2. [技术架构](#2-技术架构)
3. [功能模块总览](#3-功能模块总览)
4. [页面结构](#4-页面结构)
5. [功能详细说明](#5-功能详细说明)
6. [后端接口文档](#6-后端接口文档)
7. [数据存储方案](#7-数据存储方案)
8. [AI Prompt 体系](#8-ai-prompt-体系)
9. [部署方案](#9-部署方案)

---

## 1. 产品概述

### 1.1 产品定位

AI 医疗助手是一款面向普通用户的智能就医辅助工具，帮助用户进行**症状咨询、科室推荐、报告解读、预约挂号和健康档案管理**。

### 1.2 核心价值

- **降低就医门槛**：通过 AI 对话引导用户描述症状，推荐合适科室
- **报告易懂**：拍照上传检查报告，AI 用通俗语言解读异常指标
- **全流程闭环**：从症状咨询 → 科室推荐 → 找医生 → 在线问诊/预约挂号
- **健康档案**：自动保存问诊摘要、报告记录、预约记录

### 1.3 安全声明

> ⚕️ AI 建议仅供健康参考，不能替代医生诊断。  
> 本产品不提供处方建议，不直接判断用户患有某种疾病。  
> 遇到紧急情况（胸痛、呼吸困难、持续高热等），请立即前往医院急诊或拨打 120。

---

## 2. 技术架构

```
┌─────────────────────────────────────────────────┐
│                    前端 (Vite + React 19)         │
│  src/pages/   27 个页面组件                        │
│  src/components/ 8 个通用组件                      │
│  src/data/     Mock 数据 + localStorage 工具       │
│  src/api.js    API 请求统一封装                     │
└──────────────────┬──────────────────────────────┘
                   │ fetch('/api/*')
     ┌─────────────┴─────────────┐
     │  本地开发 (Vite 代理)       │  生产部署 (Vercel)
     │  Vite → Express :3001     │  Serverless Functions
     └─────────────┬─────────────┘
                   │
     ┌─────────────┴─────────────┐
     │     智谱 AI API            │
     │  glm-4-flash (文本对话)     │
     │  glm-4v      (图片识别)     │
     └───────────────────────────┘
```

### 2.1 前端技术

| 技术 | 用途 |
|------|------|
| React 19 | UI 框架 |
| Vite 8 | 构建工具 + 开发服务器 |
| CSS（原生） | 页面样式，组件级 CSS |
| useState | 页面路由切换 |
| localStorage | 数据持久化 |
| fetch | API 请求 |

### 2.2 后端技术

| 环境 | 方案 |
|------|------|
| 本地开发 | Express 5 (server/index.js) |
| 生产部署 | Vercel Serverless Functions (api/*.js) |
| 共享代码 | api/_lib/zhipu.js（API 调用封装）、api/_lib/prompts.js（Prompt 模板）|

### 2.3 页面路由方案

不使用 react-router，通过 App.jsx 中的 `useState(page)` 控制页面切换：

```javascript
const [page, setPage] = useState('home')
// page 值：home / chat / result / summary / doctors / detail / booking
//        / report / profile / messages / appointment ... 等 30+ 个值
```

---

## 3. 功能模块总览

| 模块 | 页面数 | 说明 |
|------|--------|------|
| 🏠 首页 | 1 | 城市定位、问候语、AI卡片、九宫格服务、提醒、健康管理 |
| 🤖 AI 健康助手 | 3 | 症状对话、就医建议结果、问诊摘要 |
| 👨‍⚕️ 找医生 | 2 | 医生列表（搜索/科室筛选/排序）、医生详情 |
| 💬 在线问诊 | 1 | 病情描述、提交成功 |
| 📅 预约挂号 | 6 | 类型选择 → 时间选择 → 确认 → 成功 → 记录 → 详情 |
| 📄 报告解读 | 1 | 图片上传 → OCR 识别 → AI 解读 → 保存 |
| 📋 健康档案 | 1 | 用户信息、健康信息、摘要列表、问诊记录、报告记录 |
| 🔔 消息中心 | 3 | 消息列表、消息详情、通知设置 |
| 👤 个人中心 | 6 | 我的页面、个人资料、编辑资料、设置、隐私安全、关于 |
| 📊 数据层 | - | mockData.js + localStorage 7 个 key |

---

## 4. 页面结构

```
App.jsx（页面路由）
├── HomePage                    首页
├── ChatPage                    AI 对话
│   ├── ResultPage              AI 就医建议结果
│   └── SummaryPage             AI 问诊摘要
├── ReportPage                  报告解读
├── DoctorListPage              找医生列表
│   ├── DoctorDetailPage        医生详情
│   └── BookingPage             在线问诊确认
├── 预约挂号流程
│   ├── AppointmentPage         选择类型
│   ├── ScheduleSelectPage      选择时间
│   ├── AppointmentConfirmPage  确认信息
│   └── AppointmentSuccessPage  预约成功
├── AppointmentRecordsPage      我的预约记录
├── AppointmentDetailPage       预约详情
├── ProfilePage                 个人中心
│   ├── ProfileDetailPage       个人资料
│   ├── EditProfilePage         编辑资料
│   ├── SettingsPage            设置
│   ├── PrivacySecurityPage     隐私安全
│   └── AboutPage               关于我们
├── HealthRecordPage            健康档案
│   ├── AiSummaryDetailPage     问诊摘要详情
│   ├── ConsultationRecordsPage 问诊记录列表
│   └── ConsultationRecordDetailPage 问诊记录详情
└── 消息
    ├── MessageCenterPage       消息中心
    ├── MessageDetailPage       消息详情
    └── NotificationSettingsPage 通知设置
```

---

## 5. 功能详细说明

### 5.1 首页 (HomePage)

**模块结构：**

| 模块 | 内容 |
|------|------|
| 顶部区域 | 📍 北京市 / 您好，李女士 👋 / 消息铃铛+未读角标 / 搜索框 |
| AI 健康助手卡片 | 蓝底渐变卡片，4 个快捷入口（症状咨询🩺/选科室🏥/报告解读📄/问诊摘要📋）+ 安全提示 |
| 常用服务九宫格 | 找医生/去挂号/在线问诊/报告解读/健康档案/我的预约/问诊记录/消息中心 |
| 今日提醒 | 动态展示：最近预约 + 未读消息数 + 最新报告 |
| 健康管理 | AI 问诊摘要 / 报告记录 / 用药记录 / 复诊提醒 |
| 底部导航 | 首页 / 找医生 / AI 助手（居中突出） / 消息 / 我的 |

### 5.2 AI 健康助手 (ChatPage + ResultPage + SummaryPage)

**流程：**
```
输入症状 → AI 追问（2-4 个关键问题）→ 多轮对话
→ 生成就医建议（/api/medical-result）
  → 症状总结
  → 建议科室（primaryDepartment + optionalDepartments）
  → 推荐原因
  → 风险提醒
  → 就诊前准备
→ 生成问诊摘要（/api/medical-summary）
  → 基础信息 / 主诉 / 症状详情 / 建议科室 / 问医生问题 / 风险提醒
```

**AI 追问规则（12 类症状）：**

| 症状类型 | 追问策略 |
|---------|---------|
| 感冒、发烧、咳嗽 | 体温/咳痰/用药/基础病 |
| 头晕、恶心 | 眩晕类型/耳鸣/肢体无力/呕吐 |
| 腹痛、腹泻 | 疼痛位置/发热/便血/饮食 |
| 胸痛、胸闷 | **立即建议急诊** |
| 皮疹、过敏 | 部位/呼吸困难/接触物/发热 |
| 其他（眼科/妇科/儿科/口腔/骨科/泌尿/精神心理） | 各有专属追问模板 |

**高风险信号（立即建议急诊）：**  
胸痛、呼吸困难、意识模糊、突然肢体无力、口角歪斜、持续高热(>39°C)、剧烈腹痛、持续呕吐、昏厥、抽搐、严重过敏、孕妇异常出血、儿童精神明显变差。

### 5.3 找医生 (DoctorListPage + DoctorDetailPage)

**医生列表页：**
- 🔍 搜索框：搜索医生姓名/医院/科室/擅长
- 科室标签：全部 / 内科 / 呼吸内科 / 儿科 / 皮肤科 / 骨科 / 妇科 / 口腔科 / 耳鼻喉科 / 全科
- 排序：综合排序 / 评分最高 / 接诊最多 / 价格最低
- 医生卡片：头像/姓名/职称/医院/科室/评分/接诊量/好评率/擅长标签/价格
- 操作：📋 详情 / 💬 咨询 / 📅 预约
- Mock 数据：20 位医生

**医生详情页：**
- 医生信息：头像/姓名/职称/医院/科室/评分/接诊量/好评率
- 医生简介（100-150 字专业介绍）
- 擅长疾病标签
- 3 种服务方式：图文问诊 / 电话问诊 / 预约挂号
- 患者评价（3 条 mock）

**联动：** AI 结果页「找 XX 医生」→ 自动筛选对应科室

### 5.4 在线问诊 (BookingPage)

- 医生信息卡片
- 病情描述输入框
- 上传图片占位（即将上线）
- 问诊须知
- 提交成功页：✅ 问诊已提交，医生会尽快回复

### 5.5 预约挂号

**完整流程（6 个页面）：**

```
AppointmentPage          → 选择挂号类型（普通¥30 / 专家¥50 / 复诊¥20）
  ↓
ScheduleSelectPage       → 7 天日期横滑 + 上/下午号源网格
  ↓
AppointmentConfirmPage   → 确认信息 + 就诊人 + 费用 + 病情补充
  ↓
AppointmentSuccessPage   → ✅ 预约成功 + 预约编号 YY20260714xxxx
  ↓
AppointmentRecordsPage   → 全部/待就诊/已完成/已取消 筛选
  ↓
AppointmentDetailPage    → 详情 + 时间线 + 取消预约 + 联系医院
```

### 5.6 报告解读 (ReportPage)

**流程：**
```
上传图片（Canvas 压缩至 1200px 宽）
  → /api/ocr-report（GLM-4V OCR → GLM-4-Flash 解读）
  → 展示 OCR 识别文字 + 报告类型 + 异常指标 + 整体解读 + 建议科室 + 问医生问题 + 风险提醒
  → 操作：找相关科室医生 / 在线问诊 / 保存到健康档案 / 生成报告问诊摘要
```

### 5.7 健康档案 (HealthRecordPage)

**内容模块：**

| 模块 | 说明 |
|------|------|
| 👤 基础信息 | 姓名/年龄/性别/手机号 |
| 💚 健康信息 | 过敏史/既往病史/慢病/用药 |
| 快捷入口 | 检查报告/问诊记录/我的预约/用药记录 |
| 📄 检查报告记录 | 已保存的报告解读历史 |
| 🤖 AI 问诊摘要 | 每次 AI 对话生成的摘要列表 → 点击查看详情 |
| 📋 最近问诊 | 历史在线问诊记录 → 点击查看详情 |

### 5.8 消息中心 (MessageCenterPage + MessageDetailPage + NotificationSettingsPage)

**消息类型：** 💬 问诊消息 / 📅 预约提醒 / 📄 报告通知 / 🔔 系统通知

**Mock 数据：** 8 条

**功能：**
- 分类标签筛选
- 未读蓝色高亮 + 角标
- 一键全部已读 / 清空已读
- 消息详情 → 根据类型跳转对应页面
- 通知设置：4 个开关 + 提前提醒时间 + 免打扰时段

**自动消息生成：**
- 问诊提交 → "问诊已提交，医生会尽快回复"
- 预约成功 → "预约成功，请按时就诊"
- 报告保存 → "报告已保存到健康档案"
- AI 摘要保存 → "AI 问诊摘要已保存"

### 5.9 个人中心 (ProfilePage)

**页面层级：**

```
ProfilePage（个人中心）
  ├── 👤 个人资料 → ProfileDetailPage → ✏️ 编辑 → EditProfilePage
  ├── 📋 健康档案 → HealthRecordPage
  ├── 📅 我的预约 → AppointmentRecordsPage
  ├── 💬 问诊记录 → ConsultationRecordsPage
  ├── 📄 报告解读记录 → ReportPage
  ├── 🔔 消息中心 → MessageCenterPage
  ├── ⚙️ 通知设置 → NotificationSettingsPage
  ├── 🔒 隐私与安全 → PrivacySecurityPage（4 个授权开关）
  ├── ⚙️ 设置 → SettingsPage（7 项功能列表 + 退出登录）
  └── ℹ️ 关于我们 → AboutPage（v1.0.0 / 产品定位 / 安全声明）
```

### 5.10 底部导航

| 位置 | 标签 | 图标 | 特殊样式 |
|------|------|------|---------|
| 1 | 首页 | 🏠 | - |
| 2 | 找医生 | 👨‍⚕️ | - |
| 3 | AI 助手 | 🤖 | 🔵 圆形蓝底按钮，向上突出 16px |
| 4 | 消息 | 🔔 | - |
| 5 | 我的 | 👤 | - |

出现在 5 个主页面：HomePage / DoctorListPage / ChatPage / MessageCenterPage / ProfilePage

### 5.11 通用组件

| 组件 | 用途 |
|------|------|
| TopBar | 顶部导航（返回按钮 + 标题） |
| BottomNav | 底部 5 个 Tab 导航 |
| Card | 白色圆角卡片 |
| PrimaryButton | 蓝底白字主按钮 |
| SecondaryButton | 浅蓝/描边次按钮 |
| SafetyNotice | 蓝色安全提示条 |
| Toast | 轻量提示浮层（自动消失） |
| EmptyState | 空状态图标 + 文案 |

---

## 6. 后端接口文档

### 6.1 接口列表

| 接口 | 方法 | 功能 | AI 模型 |
|------|------|------|--------|
| `/api/chat` | POST | AI 症状对话 | glm-4-flash |
| `/api/medical-result` | POST | 生成就医建议 JSON | glm-4-flash |
| `/api/medical-summary` | POST | 生成问诊摘要 JSON | glm-4-flash |
| `/api/report-analysis` | POST | 文字报告解读 JSON | glm-4-flash |
| `/api/ocr-report` | POST | 图片 OCR + 解读 | glm-4v → glm-4-flash |
| `/api/report-summary` | POST | 报告问诊摘要 JSON | glm-4-flash |

### 6.2 接口详细

#### POST /api/chat

```
请求：{ "message": "头疼咳嗽两天" }
响应：{ "reply": "AI 追问内容..." }
```

支持 `message`（自动包 system prompt）和 `messages`（直接使用）两种格式。

#### POST /api/medical-result

```
请求：{ "message": "头痛两天伴恶心" }
响应：{
  "symptomSummary": "头痛两天，伴有恶心",
  "primaryDepartment": "神经内科",
  "optionalDepartments": ["消化内科", "急诊科"],
  "reason": "头痛和恶心可能是神经系统或消化系统问题引起的",
  "riskWarning": "若头痛剧烈、持续加重...请立即就医",
  "preparation": ["记录头痛详细情况", "准备相关病史资料", "携带身份证件"]
}
```

**导诊规则：** 覆盖 12 类症状，primaryDepartment 严禁笼统写"内科"。

#### POST /api/ocr-report

```
请求：{ "imageBase64": "data:image/png;base64,..." }
响应：{
  "ocrText": "白细胞 11.2↑，中性粒细胞比例 78%↑...",
  "reportType": "血常规",
  "abnormalItems": [{ "name": "白细胞", "value": "11.2↑", "meaning": "高于正常值..." }],
  "summary": "白细胞和中性粒细胞比例升高，可能存在感染...",
  "recommendedDepartments": ["血液科", "感染科"],
  "questionsForDoctor": [...],
  "riskWarning": "..."
}
```

两步流程：GLM-4V OCR 识别 → GLM-4-Flash 解读。

### 6.3 错误处理

| 场景 | HTTP 状态 | 响应 |
|------|-----------|------|
| 缺少参数 | 400 | `{ "error": "message 不能为空" }` |
| 未配置 API Key | 500 | `{ "reply": "请先配置智谱 API Key" }` |
| API 限流/过载 | 502（自动重试 2 次） | `{ "reply": "AI服务暂时不可用，请稍后再试" }` |
| JSON 解析失败 | 200 + 兜底数据 | `{ ...DEFAULT, "_error": "..." }` |

**重试机制：** `callZhipu()` 封装了自动重试逻辑，429/503 等待 2-4s 后重试最多 2 次。

---

## 7. 数据存储方案

### 7.1 localStorage Key 列表

| Key | 内容 | 默认值来源 |
|-----|------|-----------|
| `userProfile` | 用户个人资料 | USER_PROFILE |
| `aiSummaries` | AI 问诊摘要 | MOCK_AI_SUMMARIES (3条) |
| `consultationRecords` | 在线问诊记录 | MOCK_CONSULTATION_RECORDS (4条) |
| `reportAnalyses` | 报告解读记录 | MOCK_REPORTS (空) |
| `appointmentRecords` | 预约挂号记录 | MOCK_APPOINTMENTS (空) |
| `messageRecords` | 消息列表 | MOCK_MESSAGES (8条) |
| `privacySettings` | 隐私授权设置 | DEFAULT_PRIVACY (全部开启) |
| `notificationSettings` | 通知设置 | DEFAULT_NOTIFY_SETTINGS |

### 7.2 Mock 数据规模

| 数据 | 数量 |
|------|------|
| 医生 | 20 位（10 个科室） |
| AI 问诊摘要 | 3 条 |
| 问诊记录 | 4 条（含时间线） |
| 消息 | 8 条（4 种类型） |
| 患者评价 | 每条医生 3 条 |

---

## 8. AI Prompt 体系

### 8.1 核心 Prompt 文件

| 文件 | 内容 |
|------|------|
| `api/_lib/prompts.js` | 8 个 System Prompt + 5 套兜底数据 |
| `src/data/aiPrompt.js` | `AI_SYSTEM_PROMPT` + `SAFETY_DISCLAIMER` |

### 8.2 Prompt 列表

| Prompt | 用途 | 关键约束 |
|--------|------|---------|
| CHAT_SYSTEM_PROMPT | 症状对话 | 4 步处理（风险筛查→信息不足→精准追问→护理建议） |
| RESULT_SYSTEM_PROMPT | 就医建议 | 12 类症状导诊规则，primaryDepartment 严禁"内科" |
| SUMMARY_SYSTEM_PROMPT | 问诊摘要 | 未提供信息写"暂未提供" |
| REPORT_SYSTEM_PROMPT | 报告解读 | 逐一解释异常指标，推荐具体科室 |
| OCR_SYSTEM_PROMPT | 图片识别 | 只输出文字，不诊断不解读 |
| REPORT_SUMMARY_PROMPT | 报告摘要 | 结合 OCR 文字和解读结果 |

### 8.3 核心约束

所有 AI Prompt 遵循：
1. 不能替代医生诊断
2. 不能直接判断疾病（严禁"你就是 XX 病"）
3. 不能开具处方
4. 不能建议自行停药或换药
5. 高风险症状优先建议急诊
6. 每次健康建议附带：`AI建议仅供健康参考，不能替代医生诊断`

---

## 9. 部署方案

### 9.1 本地开发

```bash
# 终端1：后端（Express）
npm run server          # → http://localhost:3001

# 终端2：前端（Vite + 代理）
npm run dev             # → http://localhost:5173
```

Vite 配置了 `/api` 代理到 `localhost:3001`。

### 9.2 Vercel 部署

```
环境变量（Vercel Dashboard → Settings → Environment Variables）：
  ZHIPU_API_KEY = 664db04cd5ec4db5a522718b56ad270e.IPTpn6JLempW8dvE

构建设置：
  Framework: Vite
  Build Command: npm run build
  Output Directory: dist
```

6 个 Serverless Functions 位于 `api/*.js`，自动由 Vercel 路由 `/api/*` 请求。

### 9.3 项目脚本

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "server": "node server/index.js"
}
```

### 9.4 项目文件统计

| 类别 | 数量 |
|------|------|
| 页面组件 | 27 个 (+ 27 个 CSS 文件) |
| 通用组件 | 8 个 |
| API 端点 | 6 个 (Express) + 6 个 (Vercel) |
| 数据文件 | 2 个 (mockData.js + aiPrompt.js) |
| 总模块 | 94 个 (构建统计) |
