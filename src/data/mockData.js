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

// ===== 医生数据（扁平结构，支持搜索+筛选+排序） =====
export const ALL_DOCTORS = [
  { id: 1, name: '王明', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京协和医院', department: '呼吸内科', rating: 4.9, consultCount: 3256, goodRate: '98%', specialties: ['咳嗽', '发热', '呼吸道感染', '哮喘', '慢阻肺'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '20年经验'], description: '从事呼吸内科临床工作20年，擅长呼吸系统感染性疾病、支气管哮喘、慢性阻塞性肺疾病的诊治，在肺部感染和呼吸道危急重症救治方面有丰富经验。' },
  { id: 2, name: '李婷', title: '副主任医师', city: '上海市', hospitalId: 'h005', hospital: '上海华山医院', department: '呼吸内科', rating: 4.8, consultCount: 2180, goodRate: '97%', specialties: ['慢性咳嗽', '哮喘', '肺部感染', '过敏性鼻炎'], avatar: '👩‍⚕️', price: 39, tags: ['三甲', '12年经验'], description: '擅长慢性咳嗽、支气管哮喘、肺部感染的诊治，对过敏性鼻炎与哮喘的联合管理有深入研究，注重个体化治疗方案。' },
  { id: 3, name: '张华', title: '主任医师', city: '北京市', hospitalId: 'h002', hospital: '北京天坛医院', department: '神经内科', rating: 4.9, consultCount: 4102, goodRate: '99%', specialties: ['头痛', '头晕', '脑血管疾病', '帕金森', '癫痫'], avatar: '👨‍⚕️', price: 59, tags: ['三甲', '25年经验'], description: '从事神经内科临床25年，擅长各类头痛、头晕、脑血管疾病的诊治，在帕金森病和癫痫的药物治疗方面有丰富临床经验。' },
  { id: 4, name: '陈洁', title: '副主任医师', city: '上海市', hospitalId: 'h006', hospital: '上海瑞金医院', department: '神经内科', rating: 4.7, consultCount: 1895, goodRate: '96%', specialties: ['眩晕', '偏头痛', '脑血管疾病', '面瘫'], avatar: '👩‍⚕️', price: 39, tags: ['三甲', '10年经验'], description: '专注于眩晕、偏头痛及脑血管疾病的诊治，对面神经炎（面瘫）的早期干预和康复治疗有独到见解。' },
  { id: 5, name: '刘强', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京友谊医院', department: '消化内科', rating: 4.9, consultCount: 3810, goodRate: '98%', specialties: ['腹痛', '腹泻', '胃炎', '消化不良', '胃食管反流'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '22年经验'], description: '擅长消化系统常见病和疑难病的诊治，尤其对胃炎、胃食管反流、功能性消化不良等有丰富的临床经验。' },
  { id: 6, name: '周敏', title: '副主任医师', city: '上海市', hospitalId: 'h006', hospital: '上海长海医院', department: '消化内科', rating: 4.7, consultCount: 2020, goodRate: '96%', specialties: ['胃肠疾病', '呕吐', '消化道问题', '便秘'], avatar: '👩‍⚕️', price: 35, tags: ['三甲', '8年经验'], description: '擅长胃肠功能性疾病及消化道常见病的诊治，注重饮食指导和生活方式干预。' },
  { id: 7, name: '赵磊', title: '主任医师', city: '北京市', hospitalId: 'h012', hospital: '北京同仁医院', department: '耳鼻喉科', rating: 4.8, consultCount: 2930, goodRate: '98%', specialties: ['咽痛', '鼻炎', '眩晕', '耳鸣', '听力下降'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '18年经验'], description: '擅长耳鼻喉科常见病和疑难病的诊治，尤其在鼻窦炎、过敏性鼻炎、耳鸣和眩晕的综合治疗方面经验丰富。' },
  { id: 8, name: '孙倩', title: '副主任医师', city: '上海市', hospitalId: 'h005', hospital: '上海五官科医院', department: '耳鼻喉科', rating: 4.7, consultCount: 1640, goodRate: '95%', specialties: ['咽喉疾病', '鼻窦炎', '听力问题', '声带息肉'], avatar: '👩‍⚕️', price: 35, tags: ['三甲', '9年经验'], description: '专注于咽喉疾病和鼻部疾病的微创治疗，对声带息肉术后康复和听力康复管理有深入研究。' },
  { id: 9, name: '林涛', title: '主任医师', city: '北京市', hospitalId: 'h003', hospital: '北京儿童医院', department: '儿科', rating: 4.9, consultCount: 5200, goodRate: '99%', specialties: ['儿童发热', '咳嗽', '腹泻', '生长发育', '哮喘'], avatar: '👨‍⚕️', price: 59, tags: ['三甲', '20年经验'], description: '从事儿科临床工作20年，精通儿童呼吸系统、消化系统疾病的诊治，在儿童生长发育评估和哮喘管理方面经验丰富。' },
  { id: 10, name: '杨雪', title: '副主任医师', city: '上海市', hospitalId: 'h007', hospital: '上海儿童医学中心', department: '儿科', rating: 4.8, consultCount: 3100, goodRate: '97%', specialties: ['儿童感冒', '肺炎', '过敏性咳嗽', '湿疹'], avatar: '👩‍⚕️', price: 39, tags: ['三甲', '11年经验'], description: '擅长儿童常见病和多发病的诊治，对儿童过敏性疾病的综合管理有丰富经验。' },
  { id: 11, name: '陈伟', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京积水潭医院', department: '骨科', rating: 4.8, consultCount: 4500, goodRate: '97%', specialties: ['骨折', '关节痛', '腰椎间盘突出', '颈椎病', '骨质疏松'], avatar: '👨‍⚕️', price: 55, tags: ['三甲', '23年经验'], description: '擅长各类骨折创伤、脊柱疾病和关节疾病的诊治，在腰椎间盘突出和颈椎病的保守治疗方面有独到经验。' },
  { id: 12, name: '吴芳', title: '副主任医师', city: '上海市', hospitalId: 'h006', hospital: '上海第六人民医院', department: '骨科', rating: 4.6, consultCount: 2800, goodRate: '95%', specialties: ['腰腿痛', '肩周炎', '运动损伤', '关节镜手术'], avatar: '👩‍⚕️', price: 39, tags: ['三甲', '10年经验'], description: '专注于运动损伤和关节镜微创手术，对各种急慢性运动损伤的康复治疗有丰富经验。' },
  { id: 13, name: '黄丽', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京妇产医院', department: '妇科', rating: 4.9, consultCount: 3800, goodRate: '99%', specialties: ['月经异常', '异常出血', '妇科炎症', '备孕咨询', '更年期'], avatar: '👩‍⚕️', price: 55, tags: ['三甲', '21年经验'], description: '擅长妇科常见病及内分泌疾病的诊治，在月经异常、更年期综合征和备孕指导方面有丰富临床经验。' },
  { id: 14, name: '马超', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京大学口腔医院', department: '口腔科', rating: 4.8, consultCount: 3500, goodRate: '97%', specialties: ['牙痛', '口腔溃疡', '牙龈肿痛', '种植牙', '牙齿矫正'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '19年经验'], description: '擅长口腔疾病综合诊治，精通种植牙和牙齿矫正技术，在口腔溃疡和牙周病的系统治疗方面经验丰富。' },
  { id: 15, name: '何医生', title: '主治医师', city: '北京市', hospitalId: 'h004', hospital: '朝阳社区医院', department: '全科', rating: 4.6, consultCount: 5200, goodRate: '94%', specialties: ['常见病初步评估', '慢病管理', '健康咨询', '体检报告解读'], avatar: '👨‍⚕️', price: 19, tags: ['社区', '15年经验'], description: '长期在社区从事全科医疗工作，擅长常见病的初步评估和慢病长期管理，注重预防保健。' },
  { id: 16, name: '许医生', title: '副主任医师', city: '上海市', hospitalId: 'h006', hospital: '上海东方医院', department: '全科', rating: 4.7, consultCount: 3400, goodRate: '96%', specialties: ['发热', '头晕', '腹痛分诊', '多病共存管理'], avatar: '👩‍⚕️', price: 29, tags: ['综合', '14年经验'], description: '擅长多病共存患者的综合管理和常见症状的精准分诊，在全科医学领域有丰富的临床实践经验。' },
  { id: 17, name: '宋明', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京协和医院', department: '皮肤科', rating: 4.9, consultCount: 2900, goodRate: '98%', specialties: ['皮疹', '湿疹', '荨麻疹', '银屑病', '痤疮'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '22年经验'], description: '从事皮肤科临床22年，在湿疹、荨麻疹、银屑病等常见皮肤病及疑难皮肤病的诊治方面有丰富经验。' },
  { id: 18, name: '方婷', title: '副主任医师', city: '上海市', hospitalId: 'h005', hospital: '上海皮肤病医院', department: '皮肤科', rating: 4.7, consultCount: 2100, goodRate: '96%', specialties: ['过敏性皮炎', '带状疱疹', '色斑', '脱发'], avatar: '👩‍⚕️', price: 35, tags: ['专科', '9年经验'], description: '擅长过敏性皮肤病的诊治，在痤疮、色斑和脱发的美容皮肤治疗方面有独到见解。' },
  { id: 19, name: '郑华', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京安贞医院', department: '内科', rating: 4.8, consultCount: 4200, goodRate: '97%', specialties: ['高血压', '糖尿病', '冠心病', '高血脂', '慢病管理'], avatar: '👨‍⚕️', price: 49, tags: ['三甲', '24年经验'], description: '擅长内科常见病及多发病的综合诊治，在心脑血管疾病、代谢性疾病等慢病管理方面有丰富经验。' },
  { id: 20, name: '冯敏', title: '副主任医师', city: '上海市', hospitalId: 'h006', hospital: '上海中山医院', department: '内科', rating: 4.6, consultCount: 2800, goodRate: '95%', specialties: ['糖尿病', '甲状腺疾病', '痛风', '贫血'], avatar: '👩‍⚕️', price: 35, tags: ['三甲', '11年经验'], description: '专注于内分泌代谢性疾病的诊治，在糖尿病、甲状腺疾病和痛风的个体化治疗方面有丰富临床经验。' },
]

// 旧格式兼容（DoctorListPage 已改用 ALL_DOCTORS）
export const DOCTORS = ALL_DOCTORS.reduce((acc, d) => {
  if (!acc[d.department]) acc[d.department] = []
  acc[d.department].push(d)
  return acc
}, {})

// 科室筛选标签
export const DEPT_TABS = ['全部', '内科', '呼吸内科', '儿科', '皮肤科', '骨科', '妇科', '口腔科', '耳鼻喉科', '全科']

// ===== 健康档案 - 用户信息 =====
export const USER_PROFILE = {
  name: '李女士', age: 28, gender: '女', phone: '138****8888',
  height: '165', weight: '52', bloodType: '暂未填写',
  allergyHistory: '暂无', medicalHistory: '暂无', chronicConditions: '暂无', medications: '暂无',
}

const LS_USER_PROFILE = 'userProfile'
export function loadUserProfile() { try { const d = localStorage.getItem(LS_USER_PROFILE); return d ? JSON.parse(d) : USER_PROFILE } catch { return USER_PROFILE } }
export function saveUserProfile(p) { try { localStorage.setItem(LS_USER_PROFILE, JSON.stringify(p)) } catch {} }

const DEFAULT_PRIVACY = { healthRecord: true, aiAccess: true, reportSave: true, consultSave: true }
const LS_PRIVACY = 'privacySettings'
export function loadPrivacySettings() { try { const d = localStorage.getItem(LS_PRIVACY); return d ? JSON.parse(d) : DEFAULT_PRIVACY } catch { return DEFAULT_PRIVACY } }
export function savePrivacySettings(s) { try { localStorage.setItem(LS_PRIVACY, JSON.stringify(s)) } catch {} }

// ===== AI 问诊摘要 mock =====
export const MOCK_AI_SUMMARIES = [
  {
    id: 'sum1', chiefComplaint: '嗓子疼、咳嗽 2 天', department: '呼吸内科', createdAt: '2026-07-10 14:30',
    riskSummary: '如出现持续高热、呼吸困难、胸痛等，建议及时线下就医',
    symptomDetails: { duration: '约 2 天', mainSymptoms: '咽痛、咳嗽', fever: '暂未提供', medication: '暂未提供', associatedSymptoms: '暂未提供' },
    departments: ['呼吸内科', '全科', '耳鼻喉科'],
    questionsForDoctor: ['咳嗽和咽痛是否需要进一步检查？', '是否需要用药或复诊？', '如果症状加重，需要注意哪些情况？'],
    riskWarning: '如出现持续高热、呼吸困难、胸痛、精神状态明显变差等情况，建议及时线下就医',
    basicInfo: { age: '28岁', gender: '女', medicalHistory: '暂无', allergyHistory: '暂无' },
  },
  {
    id: 'sum2', chiefComplaint: '头痛伴轻微恶心', department: '神经内科', createdAt: '2026-07-08 09:15',
    riskSummary: '若头痛剧烈、持续加重，伴有呕吐、意识模糊，请立即就医',
    symptomDetails: { duration: '约 1 天', mainSymptoms: '头痛、恶心', fever: '暂未提供', medication: '暂未提供', associatedSymptoms: '暂未提供' },
    departments: ['神经内科', '全科'],
    questionsForDoctor: ['头痛的具体位置和性质是怎样的？', '是否有加重或缓解的因素？', '是否伴随视力问题？'],
    riskWarning: '若头痛剧烈、持续加重，伴有呕吐、意识模糊、言语不清等症状，请立即就医',
    basicInfo: { age: '28岁', gender: '女', medicalHistory: '暂无', allergyHistory: '暂无' },
  },
  {
    id: 'sum3', chiefComplaint: '胃部不适、反酸', department: '消化内科', createdAt: '2026-07-05 16:45',
    riskSummary: '持续呕吐、便血、黑便、剧烈腹痛请及时就医',
    symptomDetails: { duration: '约 3 天', mainSymptoms: '胃部不适、反酸', fever: '暂未提供', medication: '暂未提供', associatedSymptoms: '暂无' },
    departments: ['消化内科', '全科'],
    questionsForDoctor: ['胃部不适和反酸可能与什么原因有关？', '是否需要做胃镜检查？', '日常饮食需要注意什么？'],
    riskWarning: '如出现剧烈腹痛、持续呕吐、便血、黑便或高热，建议及时线下就医',
    basicInfo: { age: '28岁', gender: '女', medicalHistory: '暂无', allergyHistory: '暂无' },
  },
]

// ===== 问诊记录 mock =====
export const MOCK_CONSULTATION_RECORDS = [
  {
    id: 'rec1', doctorName: '王明', department: '呼吸内科', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京协和医院',
    type: '图文问诊', status: '已完成', submittedAt: '2026-07-10 15:00',
    description: '嗓子疼、咳嗽两天，没有发热，没用过药，最近天气变化比较大。',
    doctorReply: '根据你的描述，初步考虑急性咽炎或上呼吸道感染。建议多喝温水，清淡饮食，避免辛辣刺激。如症状持续超过5天或出现发热、呼吸困难，请及时就医。\n\n⚠️ AI建议仅供健康参考，不能替代医生诊断。',
    timeline: [
      { time: '2026-07-10 15:00', text: '提交问诊' },
      { time: '2026-07-10 15:12', text: '医生已接诊' },
      { time: '2026-07-10 15:28', text: '医生已回复' },
      { time: '2026-07-10 16:00', text: '问诊完成' },
    ],
  },
  {
    id: 'rec2', doctorName: '宋明', department: '皮肤科', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京协和医院',
    type: '图文问诊', status: '已回复', submittedAt: '2026-07-09 10:30',
    description: '手臂上起了红色皮疹，有点痒，持续三天了，没有发热，最近换了新的洗衣液。',
    doctorReply: '考虑接触性皮炎可能，建议暂停使用新洗衣液，局部涂抹炉甘石洗剂止痒。如皮疹范围扩大或出现水疱，请及时就医。',
    timeline: [
      { time: '2026-07-09 10:30', text: '提交问诊' },
      { time: '2026-07-09 10:45', text: '医生已接诊' },
      { time: '2026-07-09 11:10', text: '医生已回复' },
    ],
  },
  {
    id: 'rec3', doctorName: '林涛', department: '儿科', title: '主任医师', city: '北京市', hospitalId: 'h003', hospital: '北京儿童医院',
    type: '图文问诊', status: '待回复', submittedAt: '2026-07-11 08:00',
    description: '孩子3岁，昨晚开始发烧38.2°C，有点咳嗽，精神状态还可以，吃了退烧药。',
    doctorReply: '',
    timeline: [
      { time: '2026-07-11 08:00', text: '提交问诊' },
    ],
  },
  {
    id: 'rec4', doctorName: '陈伟', department: '骨科', title: '主任医师', city: '北京市', hospitalId: 'h001', hospital: '北京积水潭医院',
    type: '图文问诊', status: '已完成', submittedAt: '2026-07-01 14:20',
    description: '打篮球扭伤了脚踝，有点肿，走路疼，没有骨折迹象，已经冰敷处理过了。',
    doctorReply: '急性踝关节扭伤，建议48小时内继续冰敷，抬高患肢，减少走动。可以外用消肿止痛药膏。如肿胀加重或无法承重，请到医院拍片排除骨折。',
    timeline: [
      { time: '2026-07-01 14:20', text: '提交问诊' },
      { time: '2026-07-01 14:35', text: '医生已接诊' },
      { time: '2026-07-01 15:02', text: '医生已回复' },
      { time: '2026-07-02 10:00', text: '问诊完成' },
    ],
  },
]

// ===== localStorage 工具函数 =====
const LS_SUMMARIES = 'aiSummaries'
const LS_RECORDS = 'consultationRecords'

export function loadSummaries() {
  try {
    const data = localStorage.getItem(LS_SUMMARIES)
    return data ? JSON.parse(data) : MOCK_AI_SUMMARIES
  } catch { return MOCK_AI_SUMMARIES }
}

export function saveSummaries(summaries) {
  try { localStorage.setItem(LS_SUMMARIES, JSON.stringify(summaries)) } catch {}
}

export function loadRecords() {
  try {
    const data = localStorage.getItem(LS_RECORDS)
    return data ? JSON.parse(data) : MOCK_CONSULTATION_RECORDS
  } catch { return MOCK_CONSULTATION_RECORDS }
}

export function saveRecords(records) {
  try { localStorage.setItem(LS_RECORDS, JSON.stringify(records)) } catch {}
}

export function addSummary(summary) {
  const summaries = loadSummaries()
  summaries.unshift({ ...summary, id: 'sum' + Date.now(), createdAt: new Date().toLocaleString('zh-CN') })
  saveSummaries(summaries)
  return summaries
}

export function addRecord(record) {
  const records = loadRecords()
  records.unshift({
    ...record,
    id: 'rec' + Date.now(),
    submittedAt: new Date().toLocaleString('zh-CN'),
    status: '待回复',
    timeline: [{ time: new Date().toLocaleString('zh-CN'), text: '提交问诊' }],
  })
  saveRecords(records)
  return records
}

// ===== 报告解读历史 =====
const LS_REPORTS = 'reportAnalyses'
const MOCK_REPORTS = []

export function loadReports() {
  try {
    const data = localStorage.getItem(LS_REPORTS)
    return data ? JSON.parse(data) : MOCK_REPORTS
  } catch { return MOCK_REPORTS }
}

export function saveReports(reports) {
  try { localStorage.setItem(LS_REPORTS, JSON.stringify(reports)) } catch {}
}

export function addReport(report) {
  const reports = loadReports()
  reports.unshift({
    ...report,
    id: 'rpt' + Date.now(),
    createdAt: new Date().toLocaleString('zh-CN'),
  })
  saveReports(reports)
  return reports
}

// ===== 预约挂号 =====
const LS_APPOINTMENTS = 'appointmentRecords'
const MOCK_APPOINTMENTS = []

export function loadAppointments() {
  try { const d = localStorage.getItem(LS_APPOINTMENTS); return d ? JSON.parse(d) : MOCK_APPOINTMENTS } catch { return MOCK_APPOINTMENTS }
}
export function saveAppointments(list) { try { localStorage.setItem(LS_APPOINTMENTS, JSON.stringify(list)) } catch {} }
export function addAppointment(apt) {
  const list = loadAppointments()
  const item = { ...apt, id: 'apt' + Date.now(), appointmentNo: 'YY' + new Date().toISOString().slice(0,10).replace(/-/g,'') + String(Math.random()).slice(2,6), status: '待就诊', createdAt: new Date().toLocaleString('zh-CN') }
  list.unshift(item)
  saveAppointments(list)
  return item
}
export function updateAppointment(id, updates) {
  const list = loadAppointments()
  const idx = list.findIndex(a => a.id === id)
  if (idx >= 0) { list[idx] = { ...list[idx], ...updates }; saveAppointments(list) }
  return list
}

// 号源生成
export function generateSlots() {
  const slots = []
  const now = new Date()
  for (let d = 0; d < 7; d++) {
    const date = new Date(now)
    date.setDate(date.getDate() + d)
    const dateStr = `${date.getMonth()+1}月${date.getDate()}日`
    const dayNames = ['周日','周一','周二','周三','周四','周五','周六']
    const dayName = dayNames[date.getDay()]
    const am = []
    const pm = []
    if (d === 0) { am.push({ time:'09:00-10:00', left:3 }); am.push({ time:'10:00-11:00', left:0 }); pm.push({ time:'14:00-15:00', left:5 }); pm.push({ time:'15:00-16:00', left:2 }) }
    else if (d === 1) { am.push({ time:'09:00-10:00', left:2 }); am.push({ time:'10:30-11:30', left:1 }); pm.push({ time:'14:30-15:30', left:0 }); pm.push({ time:'15:30-16:30', left:3 }) }
    else if (d === 2) { am.push({ time:'08:30-09:30', left:4 }); am.push({ time:'09:30-10:30', left:3 }); pm.push({ time:'13:30-14:30', left:6 }); pm.push({ time:'14:30-15:30', left:1 }) }
    else { am.push({ time:'09:00-10:00', left:Math.floor(Math.random()*5)+1 }); pm.push({ time:'14:00-15:00', left:Math.floor(Math.random()*6) }) }
    slots.push({ dateStr, dayName, am, pm, fullDate: `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}` })
  }
  return slots
}

// ===== 消息中心 =====
const LS_MESSAGES = 'messageRecords'
const LS_NOTIFY_SETTINGS = 'notificationSettings'

const MOCK_MESSAGES = [
  { id:'msg1',type:'consultation',title:'张医生已回复你的问诊',content:'张华医生已回复你的头痛问诊，请查看详情。',time:'2026-07-13 15:28',isRead:false,relatedId:'rec1',actionText:'查看问诊详情',status:'已回复'},
  { id:'msg2',type:'appointment',title:'你明天上午有一条呼吸内科预约',content:'预约医生：王明，就诊时间：7月14日 09:00-10:00，请提前15分钟到院。',time:'2026-07-13 10:00',isRead:false,relatedId:'apt1',actionText:'查看预约详情',status:'待就诊'},
  { id:'msg3',type:'report',title:'血常规报告解读已完成',content:'报告类型：血常规，白细胞和中性粒细胞比例偏高，建议咨询血液科。',time:'2026-07-12 16:45',isRead:true,relatedId:'rpt1',actionText:'查看报告详情',status:'已完成'},
  { id:'msg4',type:'system',title:'AI健康助手已更新安全提示',content:'新增强化提示：AI建议仅供健康参考，不能替代医生诊断。请在使用时注意。',time:'2026-07-12 09:00',isRead:true,relatedId:'',actionText:'我知道了',status:''},
  { id:'msg5',type:'consultation',title:'李医生建议你补充症状描述',content:'李婷医生希望了解更多细节：症状持续时间？有没有伴随症状？请尽快补充。',time:'2026-07-11 14:10',isRead:false,relatedId:'rec5',actionText:'补充描述',status:'待补充'},
  { id:'msg6',type:'appointment',title:'请提前30分钟到院取号',content:'就诊提醒：你预约的陈伟医生骨科门诊，请携带身份证和医保卡到院取号。',time:'2026-07-10 08:30',isRead:true,relatedId:'apt6',actionText:'查看预约详情',status:'已提醒'},
  { id:'msg7',type:'report',title:'报告已保存到健康档案',content:'肝功能检查报告解读已自动保存到你的健康档案，可随时查看。',time:'2026-07-09 11:20',isRead:true,relatedId:'rpt7',actionText:'查看报告详情',status:'已保存'},
  { id:'msg8',type:'system',title:'欢迎使用 AI健康助手',content:'你好！AI健康助手为你提供症状咨询、科室推荐、报告解读、医生预约等服务。开始你的健康之旅吧！',time:'2026-07-08 08:00',isRead:true,relatedId:'',actionText:'开始使用',status:''},
]

export const DEFAULT_NOTIFY_SETTINGS = {
  consultation: true, appointment: true, report: true, system: true,
  remindBefore: '30分钟', quietHours: '22:00-08:00',
}

export function loadMessages() { try { const d = localStorage.getItem(LS_MESSAGES); return d ? JSON.parse(d) : MOCK_MESSAGES } catch { return MOCK_MESSAGES } }
export function saveMessages(list) { try { localStorage.setItem(LS_MESSAGES, JSON.stringify(list)) } catch {} }
export function addMessage(msg) { const list = loadMessages(); list.unshift({ ...msg, id:'msg'+Date.now(), time:new Date().toLocaleString('zh-CN'), isRead:false }); saveMessages(list); return list }
export function markMessageRead(id) { const list = loadMessages(); const idx = list.findIndex(m=>m.id===id); if(idx>=0){list[idx]={...list[idx],isRead:true};saveMessages(list)} return list }
export function markAllRead() { const list = loadMessages().map(m=>({...m,isRead:true})); saveMessages(list); return list }
export function clearReadMessages() { const list = loadMessages().filter(m=>!m.isRead); saveMessages(list); return list }

export function loadNotifySettings() { try { const d = localStorage.getItem(LS_NOTIFY_SETTINGS); return d ? JSON.parse(d) : DEFAULT_NOTIFY_SETTINGS } catch { return DEFAULT_NOTIFY_SETTINGS } }
export function saveNotifySettings(s) { try { localStorage.setItem(LS_NOTIFY_SETTINGS, JSON.stringify(s)) } catch {} }

// 自动生成消息的快捷函数
export function notifyConsultationSubmitted(doctorName) { addMessage({ type:'consultation', title:'问诊已提交，医生会尽快回复', content:`你已向${doctorName||'医生'}提交图文问诊，预计30分钟内回复。`, relatedId:'', actionText:'查看问诊记录', status:'待回复' }) }
export function notifyAppointmentCreated(doctorName, time) { addMessage({ type:'appointment', title:'预约成功，请按时就诊', content:`预约医生：${doctorName||'医生'}，就诊时间：${time||''}，请提前15分钟到院。`, relatedId:'', actionText:'查看预约详情', status:'待就诊' }) }
export function notifyReportSaved(reportType) { addMessage({ type:'report', title:'报告已保存到健康档案', content:`${reportType||'检查报告'}解读已完成并保存到健康档案。`, relatedId:'', actionText:'查看报告详情', status:'已保存' }) }
export function notifySummarySaved() { addMessage({ type:'system', title:'AI问诊摘要已保存', content:'AI问诊摘要已保存到健康档案，你可以在健康档案页查看。', relatedId:'', actionText:'查看摘要', status:'' }) }
