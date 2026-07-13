/**
 * AI 健康助手 Demo 模拟数据
 * 后续接入真实 API 后替换此文件即可
 */

import { SAFETY_DISCLAIMER } from './aiPrompt'

// ===== AI 欢迎语（按入口区分） =====
export const WELCOME_MESSAGES = {
  symptom: {
    text: '你好！我是你的 AI 健康助手 🤖\n请描述你的症状，比如哪里不舒服、持续多久了、有没有其他伴随症状。我会帮你进行初步分析。',
  },
  dept: {
    text: '你好！我是你的 AI 健康助手 🤖\n请告诉我你的主要症状，我来帮你推荐最合适的科室，避免挂错号、走弯路。',
  },
  default: {
    text: '你好！我是你的 AI 健康助手 🤖\n请问有什么可以帮你的？你可以描述症状，我帮你初步分析；也可以告诉我需求，我帮你推荐合适的科室。',
  },
}

// ===== 快捷问题列表 =====
export const QUICK_CHIPS = ['头痛发热', '咳嗽胸闷', '胃痛腹泻', '帮我选科室']

// ===== 模拟 AI 追问（第1轮） =====
export const AI_FOLLOWUP_REPLY = `感谢你的描述。为了更好地了解情况，我想再确认几个问题：

1️⃣ 这种情况持续多久了？
2️⃣ 有没有发热、胸闷或呼吸困难？
3️⃣ 是否用过药？

请告诉我更多细节，我好给你更准确的建议 🙏`

// ===== 模拟 AI 科室推荐 =====
export const AI_DEPT_REPLY = `好的！为了帮你推荐合适的科室，请告诉我你的主要症状是什么？

以下是一些参考：
• 🫀 胸痛、心慌 → 建议 心内科
• 🤧 咳嗽、发热、感冒 → 建议 呼吸内科
• 🍽️ 胃痛、消化不良 → 建议 消化内科
• 🦴 关节疼痛、骨折 → 建议 骨科
• 🧠 头痛、头晕 → 建议 神经内科

请描述你的症状，我帮你精准匹配科室 👨‍⚕️`

// ===== 模拟 AI 最终建议 =====
export const AI_ADVICE_REPLY = `根据你描述的情况，以下是我的初步分析和建议：

💡 **日常护理建议**
• 多休息，保证充足睡眠
• 饮食清淡，多喝温水
• 密切观察症状变化

🏥 **就医建议**
• 如果症状持续超过 3 天或明显加重，建议尽快就医
• 可就近前往社区医院或综合医院对应科室

⚠️ **重要提示**
${SAFETY_DISCLAIMER}。如出现紧急情况（剧烈疼痛、高烧不退、呼吸困难等），请立即拨打 120 或前往急诊。`

// ===== AI 结果页数据 =====
export const RESULT_DATA = {
  symptomSummary: '你描述的情况是**嗓子疼、咳嗽**，持续约 2 天，目前未发现明显高风险信息。',
  primaryDept: '呼吸内科',
  secondaryDepts: ['全科', '耳鼻喉科'],
  reason: '咳嗽、咽痛等症状通常与呼吸道或咽喉相关，建议由医生进一步评估。',
  riskWarning: '如果出现持续高热、呼吸困难、胸痛、精神状态明显变差等情况，建议及时线下就医。',
  prepItems: [
    '记录症状持续时间',
    '是否发热',
    '是否用过药',
    '是否有过敏史',
    '既往病史',
  ],
}

// ===== 问诊摘要页数据 =====
export const SUMMARY_DATA = {
  basicInfo: [
    { label: '年龄', value: '暂未提供', empty: true },
    { label: '性别', value: '暂未提供', empty: true },
    { label: '既往病史', value: '暂未提供', empty: true },
    { label: '过敏史', value: '暂未提供', empty: true },
  ],
  chiefComplaint: '嗓子疼、咳嗽 2 天',
  symptomDetails: [
    { label: '症状时间', value: '约 2 天', empty: false },
    { label: '主要症状', value: '咽痛、咳嗽', empty: false },
    { label: '是否发热', value: '暂未提供', empty: true },
    { label: '是否用药', value: '暂未提供', empty: true },
    { label: '伴随症状', value: '暂未提供', empty: true },
  ],
  deptTags: [
    { name: '呼吸内科', primary: true },
    { name: '全科', primary: false },
    { name: '耳鼻喉科', primary: false },
  ],
  questions: [
    '咳嗽和咽痛是否需要进一步检查？',
    '是否需要用药或复诊？',
    '如果症状加重，需要注意哪些情况？',
  ],
  riskWarning: '如出现持续高热、呼吸困难、胸痛、精神状态明显变差等情况，建议及时线下就医。',
}

// ===== 问诊摘要全文（用于复制） =====
export const SUMMARY_FULL_TEXT = `【AI 问诊摘要报告】

基础信息
年龄：暂未提供
性别：暂未提供
既往病史：暂未提供
过敏史：暂未提供

主诉
嗓子疼、咳嗽 2 天

症状详情
症状时间：约 2 天
主要症状：咽痛、咳嗽
是否发热：暂未提供
是否用药：暂未提供
伴随症状：暂未提供

建议咨询科室
呼吸内科 / 全科 / 耳鼻喉科

建议向医生确认的问题
1. 咳嗽和咽痛是否需要进一步检查？
2. 是否需要用药或复诊？
3. 如果症状加重，需要注意哪些情况？

风险提醒
如出现持续高热、呼吸困难、胸痛、精神状态明显变差等情况，建议及时线下就医。

---
⚠️ ${SAFETY_DISCLAIMER}`

// ===== 医生数据 =====
export const DOCTORS = {
  '呼吸内科': [
    { name: '王明', title: '主任医师', hospital: '三甲医院', rating: 4.9, patients: 3256, tags: ['咳嗽', '发热', '呼吸道感染'] },
    { name: '李婷', title: '副主任医师', hospital: '三甲医院', rating: 4.8, patients: 2180, tags: ['慢性咳嗽', '哮喘', '肺部感染'] },
  ],
  '神经内科': [
    { name: '张华', title: '主任医师', hospital: '三甲医院', rating: 4.9, patients: 4102, tags: ['头痛', '头晕', '神经系统疾病'] },
    { name: '陈洁', title: '副主任医师', hospital: '三甲医院', rating: 4.7, patients: 1895, tags: ['眩晕', '偏头痛', '脑血管疾病'] },
  ],
  '耳鼻喉科': [
    { name: '赵磊', title: '主任医师', hospital: '三甲医院', rating: 4.8, patients: 2930, tags: ['咽痛', '鼻炎', '眩晕', '耳鸣'] },
    { name: '孙倩', title: '副主任医师', hospital: '三甲医院', rating: 4.7, patients: 1640, tags: ['咽喉疾病', '鼻窦炎', '听力问题'] },
  ],
  '消化内科': [
    { name: '刘强', title: '主任医师', hospital: '三甲医院', rating: 4.9, patients: 3810, tags: ['腹痛', '腹泻', '胃炎', '消化不良'] },
    { name: '周敏', title: '副主任医师', hospital: '三甲医院', rating: 4.7, patients: 2020, tags: ['胃肠疾病', '呕吐', '消化道问题'] },
  ],
  '全科': [
    { name: '何医生', title: '主治医师', hospital: '社区医院', rating: 4.6, patients: 5200, tags: ['常见病初步评估', '慢病管理'] },
    { name: '许医生', title: '副主任医师', hospital: '综合医院', rating: 4.7, patients: 3400, tags: ['发热', '头晕', '腹痛等常见问题分诊'] },
  ],
}

// 科室筛选标签列表
export const DEPT_TABS = ['呼吸内科', '神经内科', '耳鼻喉科', '消化内科', '全科']
