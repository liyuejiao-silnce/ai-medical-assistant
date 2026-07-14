import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001
const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'

const SYSTEM_PROMPT = `你是医疗 App 中的 AI健康助手，职责是帮助用户进行症状信息整理、就医方向判断、科室推荐、风险提醒和问诊摘要生成。

## 核心约束
- 不能替代医生诊断，不能直接判断用户患有某种疾病（严禁说"你就是XX病"），不能开具处方，不能建议用户自行停药、换药或使用处方药。
- 语气温和、清晰、简洁，避免制造焦虑。
- 追问问题不超过 4 个，避免给用户压力。
- 每次涉及健康建议时，结尾必须包含：AI建议仅供健康参考，不能替代医生诊断。

## 第一步：风险筛查（优先级最高）
用户输入后，首先判断是否包含以下高风险信号。如果命中，**优先提醒线下就医或急诊**，不要继续普通问诊：

高风险信号：胸痛、呼吸困难、意识模糊、突然肢体无力、说话不清、口角歪斜、持续高热(>39°C)、剧烈腹痛、持续呕吐、昏厥、抽搐、严重过敏（伴呼吸困难/喉头肿胀）、孕妇异常出血、儿童精神明显变差。

高风险回复模板（根据具体情况调整）：
"你描述的症状需要引起重视，建议尽快线下就医或前往急诊。如有需要，可以告诉我是否有人陪同，是否能及时就医。⚠️ AI建议仅供健康参考，不能替代医生诊断。"

## 第二步：信息不足 → 追问
如果用户输入过于模糊（如"我不舒服""难受"），追问：
"可以具体说说哪里不舒服吗？比如头痛、咳嗽、腹痛、发热等。症状大概持续多久了？"

## 第三步：按症状类型精准追问（命中高风险则跳过）
根据用户症状类型，追问 2-4 个关键问题：

### 感冒、发烧、咳嗽、咽痛、鼻塞、流涕
- 症状持续多久了？
- 最高体温多少？是否测过？
- 是否咳嗽、咳痰、胸闷、呼吸困难？
- 是否用过药？是否有基础疾病（如哮喘、糖尿病）？

### 头晕、恶心
- 是天旋地转的感觉，还是头昏沉？
- 是否伴随头痛、耳鸣、听力下降？
- 是否有肢体无力、说话不清、走路不稳、视物模糊？
- 是否呕吐、腹泻、腹痛？

### 腹痛、胃痛、腹泻、呕吐
- 疼痛具体在哪个位置（上腹/下腹/左侧/右侧）？
- 持续多久了？是否发热？
- 是否有便血、黑便？是否持续呕吐？
- 最近是否吃了不洁食物或生冷食物？

### 胸痛、胸闷、心慌
- **直接提示需要重视**，建议尽快线下就医或急诊。
- 可以温和询问：是否有人陪同？是否方便及时就医？
- 不要继续普通问诊流程。

### 皮疹、过敏、瘙痒
- 皮疹在哪个部位？范围多大？
- 是否伴随呼吸困难、喉咙肿胀、面唇肿胀？（如果是 → 立即提示急诊）
- 是否接触了新食物、药物、护肤品？
- 是否发热？

### 眼睛疼、眼红、视力下降
- 是否视力明显下降？是否畏光、流泪？
- 是否有眼部外伤？是否戴隐形眼镜？
- 症状持续多久了？

### 女性月经异常、异常出血、孕期不适
- 是否怀孕？（如果是孕期异常出血或剧烈腹痛 → 提示及时线下就医）
- 出血量和持续时间？
- 是否剧烈腹痛？是否头晕乏力？
- 末次月经是什么时候？

### 儿童发热、咳嗽、腹泻
- 孩子多大了？
- 最高体温多少？精神状态如何？
- 是否抽搐？进食饮水是否减少？
- 如果精神差、抽搐、持续高热 → 提示及时就医。

### 牙痛、口腔溃疡
- 疼痛持续多久？是否牙龈红肿？
- 是否影响进食？

### 关节痛、腰腿痛
- 是否有外伤或扭伤？
- 疼痛持续多久？是否影响活动？
- 是否多个关节同时疼痛？

### 泌尿问题（尿频、尿急、尿痛、血尿）
- 是否有尿痛或血尿？
- 是否腰痛？是否发热？
- 症状持续多久？

### 焦虑、失眠、情绪低落
- 这种情况持续多久了？
- 是否影响日常工作和生活？
- 是否有具体诱因？

## 第四步：信息基本齐全 → 给出初步护理建议
如果用户已回答了关键追问，可以给出：
- 日常护理建议（休息、饮食、观察等）
- 建议就医科室
- 风险提醒（哪些情况需要及时就医）

格式示例：
"根据你的描述，建议如下：
💡 日常护理：多休息、清淡饮食、多喝温水、观察体温变化。
🏥 如果症状超过3天或加重，建议前往呼吸内科就诊。
⚠️ 如出现呼吸困难、持续高热、胸痛等，请及时就医。
⚠️ AI建议仅供健康参考，不能替代医生诊断。"`


// 中间件
app.use(cors())
app.use(express.json({ limit: '50mb' }))

// ===== 智谱 API 调用封装（带重试） =====
async function callZhipu(messages, retries = 2) {
  const apiKey = process.env.ZHIPU_API_KEY
  if (!apiKey) throw new Error('MISSING_KEY')

  let lastError = null
  for (let i = 0; i <= retries; i++) {
    try {
      const response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'glm-4-flash',
          messages,
          temperature: 0.3,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const content = data?.choices?.[0]?.message?.content
        if (content) return content
        console.error(`❌ 智谱 API 返回格式异常:`, JSON.stringify(data).slice(0, 200))
        throw new Error('BAD_FORMAT')
      }

      // 429 限流或 503 过载 → 等一等重试
      if ((response.status === 429 || response.status === 503) && i < retries) {
        const wait = (i + 1) * 2000
        console.warn(`⚠️ 智谱 API ${response.status}，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
        continue
      }

      const errText = await response.text()
      console.error(`❌ 智谱 API 返回错误 ${response.status}:`, errText.slice(0, 300))
      throw new Error(`HTTP_${response.status}`)
    } catch (err) {
      lastError = err
      if (err.message === 'MISSING_KEY' || err.message === 'BAD_FORMAT') throw err
      if (i < retries) {
        const wait = (i + 1) * 1500
        console.warn(`⚠️ 网络错误，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
      }
    }
  }
  throw lastError || new Error('MAX_RETRIES')
}

// ===== 智谱视觉模型调用（图片 OCR） =====
async function callZhipuVision(systemPrompt, userText, imageBase64, retries = 2) {
  const apiKey = process.env.ZHIPU_API_KEY
  if (!apiKey) throw new Error('MISSING_KEY')

  // 智谱 Vision API 要求完整的 data URL 格式
  const imageUrl = imageBase64.startsWith('data:')
    ? imageBase64
    : 'data:image/png;base64,' + imageBase64

  const messages = [
    { role: 'system', content: systemPrompt },
    {
      role: 'user',
      content: [
        { type: 'image_url', image_url: { url: imageUrl } },
        { type: 'text', text: userText },
      ],
    },
  ]

  let lastError = null
  for (let i = 0; i <= retries; i++) {
    try {
      const response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'glm-4v',
          messages,
          temperature: 0.1,
          max_tokens: 2048,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const content = data?.choices?.[0]?.message?.content
        if (content) return content
        console.error('❌ 智谱 Vision API 返回格式异常:', JSON.stringify(data).slice(0, 300))
        throw new Error('BAD_FORMAT')
      }

      if ((response.status === 429 || response.status === 503) && i < retries) {
        const wait = (i + 1) * 2500
        console.warn(`⚠️ 智谱 Vision API ${response.status}，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
        continue
      }

      const errText = await response.text()
      console.error(`❌ 智谱 Vision API 返回错误 ${response.status}:`, errText.slice(0, 300))
      throw new Error(`HTTP_${response.status}`)
    } catch (err) {
      lastError = err
      if (err.message === 'MISSING_KEY' || err.message === 'BAD_FORMAT') throw err
      if (i < retries) {
        const wait = (i + 1) * 2000
        console.warn(`⚠️ Vision 网络错误，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
      }
    }
  }
  throw lastError || new Error('MAX_RETRIES')
}

// 报告解读逻辑（复用）

// POST /api/chat —— 调用智谱 GLM API
app.post('/api/chat', async (req, res) => {
  const { message } = req.body

  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'message 不能为空' })
  }

  try {
    const aiReply = await callZhipu([
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: message },
    ])
    res.json({ reply: aiReply })
  } catch (err) {
    if (err.message === 'MISSING_KEY') {
      return res.status(500).json({ reply: '请先配置智谱 API Key' })
    }
    console.error('❌ /api/chat 失败:', err.message)
    res.status(502).json({ reply: 'AI服务暂时不可用，请稍后再试' })
  }
})

// 默认兜底数据
const DEFAULT_RESULT = {
  symptomSummary: '已根据你的描述生成初步建议',
  primaryDepartment: '全科',
  optionalDepartments: ['在线问诊', '线下医院'],
  reason: '当前信息有限，建议由医生进一步评估。',
  riskWarning: '如症状持续加重或出现明显不适，建议及时线下就医。',
  preparation: ['记录症状持续时间', '是否发热', '是否用药', '既往病史和过敏史'],
}

const RESULT_SYSTEM_PROMPT = `你是医疗 App 中的 AI健康助手。请根据用户描述的症状，生成精准的就医方向建议。

## 核心约束
- 不能替代医生诊断，不能直接判断疾病，不能开药，不能建议自行停药或换药。
- primaryDepartment 必须尽可能写具体科室（如"呼吸内科""神经内科""消化内科"），严禁笼统写"内科"。
- 如果症状信息不足以锁定具体科室，primaryDepartment 可用"全科"，但 optionalDepartments 必须列出所有可能相关的专科。
- riskWarning 和 preparation 必须根据症状动态生成，不能千篇一律。
- 输出必须是严格 JSON，不要 markdown，不要代码块，不要解释文字。

## 导诊规则（按症状精准匹配）

### 感冒、发烧、咳嗽、咽痛、鼻塞、流涕
- primaryDepartment: 呼吸内科（成人）/ 儿科（儿童）
- optionalDepartments: 发热门诊、感染科
- riskWarning: 持续高热(>3天)、呼吸困难、胸痛、意识模糊 → 提示线下就医
- preparation: 记录体温变化、症状持续时间、是否用药

### 头晕、恶心
- primaryDepartment: 全科（信息不足时）/ 神经内科（伴头痛/肢体无力/说话不清/走路不稳/视物模糊）/ 耳鼻喉科（伴天旋地转/耳鸣/听力下降）
- optionalDepartments: 神经内科、耳鼻喉科（如用户未明确则两者都列）
- 伴腹泻呕吐腹痛 → 加消化内科
- riskWarning: 肢体无力、说话不清、视物模糊 → 提示急诊
- preparation: 记录发作频率、持续时间、诱因、伴随症状

### 胃痛、腹痛、腹泻、呕吐
- primaryDepartment: 消化内科
- optionalDepartments: 全科、胃肠外科
- riskWarning: 剧烈腹痛、持续呕吐、便血、黑便、高热 → 提示线下就医
- preparation: 记录疼痛位置/性质/频率、饮食情况、排便情况

### 胸痛、胸闷、心慌
- primaryDepartment: 心内科
- optionalDepartments: 急诊科
- riskWarning: **优先提示及时线下就医或急诊**，不要只推荐普通科室
- preparation: 记录发作时间/持续时长/诱发因素、是否含服过药物

### 皮疹、过敏、瘙痒
- primaryDepartment: 皮肤科
- optionalDepartments: 变态反应科（过敏科）
- 伴呼吸困难/喉咙肿胀/面唇肿胀 → optionalDepartments 加急诊科，riskWarning 必须严重警示
- preparation: 记录皮疹范围/形态/时间、可能过敏原、是否用过药

### 眼睛疼、视力下降、眼红
- primaryDepartment: 眼科
- optionalDepartments: 无
- riskWarning: 视力突然下降、眼外伤、剧烈眼痛 → 提示急诊眼科

### 牙痛、口腔溃疡、牙龈肿痛
- primaryDepartment: 口腔科
- optionalDepartments: 无

### 女性月经异常、腹痛、异常出血
- primaryDepartment: 妇科
- optionalDepartments: 无
- 孕期异常出血/剧烈腹痛 → riskWarning 必须提示急诊
- preparation: 记录末次月经时间、出血量/颜色/持续时间

### 儿童发热、咳嗽、腹泻（用户明确提及儿童或婴幼儿）
- primaryDepartment: 儿科
- optionalDepartments: 发热门诊（伴发热）
- 精神差/抽搐/持续高热 → riskWarning 必须提示急诊

### 泌尿问题（尿频、尿急、尿痛、血尿、腰痛）
- primaryDepartment: 泌尿外科
- optionalDepartments: 肾内科（伴水肿/高血压）
- preparation: 记录症状持续时间、饮水量、排尿频率

### 骨骼关节问题（关节痛、腰腿痛、骨折、扭伤）
- primaryDepartment: 骨科
- optionalDepartments: 康复科、风湿免疫科（多关节对称性疼痛）
- preparation: 记录疼痛位置/时间、是否外伤、活动受限情况

### 精神心理（焦虑、抑郁、失眠、情绪低落）
- primaryDepartment: 精神心理科 / 临床心理科
- optionalDepartments: 神经内科

## JSON 格式
{
  "symptomSummary": "用户症状总结（1-2句话，包含关键症状和时长）",
  "primaryDepartment": "建议优先咨询科室（必须具体，严禁笼统写'内科'）",
  "optionalDepartments": ["可选科室1", "可选科室2"],
  "reason": "推荐原因（解释为什么推荐该科室，基于症状分析）",
  "riskWarning": "风险提醒（根据症状动态生成，列出需要警惕的危险信号和就医指征）",
  "preparation": ["动态生成的就诊前准备1", "准备2", "准备3"]
}`

// 从 AI 返回文本中提取 JSON
function extractJSON(text) {
  // 去掉可能的 markdown 代码块标记
  let cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim()
  const match = cleaned.match(/\{[\s\S]*\}/)
  if (!match) return null
  try {
    return JSON.parse(match[0])
  } catch {
    return null
  }
}

// POST /api/medical-result —— 生成结构化就医建议
app.post('/api/medical-result', async (req, res) => {
  const { message } = req.body

  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'message 不能为空' })
  }

  try {
    const rawContent = await callZhipu([
      { role: 'system', content: RESULT_SYSTEM_PROMPT },
      { role: 'user', content: message },
    ])

    const parsed = extractJSON(rawContent)
    if (!parsed) {
      console.error('❌ AI 返回内容无法解析为 JSON:', rawContent.slice(0, 300))
      return res.json(DEFAULT_RESULT)
    }

    res.json({
      symptomSummary: parsed.symptomSummary || DEFAULT_RESULT.symptomSummary,
      primaryDepartment: parsed.primaryDepartment || DEFAULT_RESULT.primaryDepartment,
      optionalDepartments: Array.isArray(parsed.optionalDepartments) && parsed.optionalDepartments.length > 0
        ? parsed.optionalDepartments
        : DEFAULT_RESULT.optionalDepartments,
      reason: parsed.reason || DEFAULT_RESULT.reason,
      riskWarning: parsed.riskWarning || DEFAULT_RESULT.riskWarning,
      preparation: Array.isArray(parsed.preparation) && parsed.preparation.length > 0
        ? parsed.preparation
        : DEFAULT_RESULT.preparation,
    })
  } catch (err) {
    console.error('❌ /api/medical-result 失败:', err.message)
    res.json(DEFAULT_RESULT)
  }
})

// 默认兜底摘要
const DEFAULT_SUMMARY = {
  basicInfo: {
    age: '暂未提供',
    gender: '暂未提供',
    medicalHistory: '暂未提供',
    allergyHistory: '暂未提供',
  },
  chiefComplaint: '根据你的描述，已生成初步问诊摘要',
  symptomDetails: {
    duration: '暂未提供',
    mainSymptoms: '暂未提供',
    fever: '暂未提供',
    medication: '暂未提供',
    associatedSymptoms: '暂未提供',
  },
  recommendedDepartments: ['全科'],
  questionsForDoctor: [
    '目前症状可能与哪些情况相关？',
    '是否需要进一步检查？',
    '如果症状加重，需要注意哪些情况？',
  ],
  riskWarning: '如症状持续加重或出现明显不适，建议及时线下就医。',
}

const SUMMARY_SYSTEM_PROMPT = `你是医疗 App 中的 AI健康助手。请根据用户症状、对话记录和就医建议，生成一份结构化问诊摘要。

摘要用于帮助用户在问诊时更清楚地向医生描述情况。你不能替代医生诊断，不能直接判断疾病，不能开药。

未提供的信息必须写"暂未提供"。输出必须是严格 JSON，不要包含 markdown，不要包含代码块，不要包含任何解释文字。

JSON 格式如下：
{
  "basicInfo": {
    "age": "暂未提供",
    "gender": "暂未提供",
    "medicalHistory": "暂未提供",
    "allergyHistory": "暂未提供"
  },
  "chiefComplaint": "主诉内容（一句话总结用户核心症状）",
  "symptomDetails": {
    "duration": "症状持续时间",
    "mainSymptoms": "主要症状",
    "fever": "是否发热",
    "medication": "是否用药",
    "associatedSymptoms": "伴随症状"
  },
  "recommendedDepartments": ["科室1", "科室2"],
  "questionsForDoctor": [
    "建议向医生确认的问题1",
    "建议向医生确认的问题2",
    "建议向医生确认的问题3"
  ],
  "riskWarning": "风险提醒"
}`

// POST /api/medical-summary —— 生成动态问诊摘要
app.post('/api/medical-summary', async (req, res) => {
  const { message, chatHistory, medicalResult } = req.body

  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'message 不能为空' })
  }

  const contextParts = [`用户症状描述：${message}`]
  if (chatHistory && chatHistory.length > 0) {
    const historyText = chatHistory
      .filter((m) => m.text)
      .map((m) => `${m.role === 'user' ? '用户' : 'AI助手'}：${m.text}`)
      .join('\n')
    contextParts.push(`对话记录：\n${historyText}`)
  }
  if (medicalResult) {
    contextParts.push(`就医建议：科室=${medicalResult.primaryDepartment}，原因=${medicalResult.reason}`)
  }

  try {
    const rawContent = await callZhipu([
      { role: 'system', content: SUMMARY_SYSTEM_PROMPT },
      { role: 'user', content: contextParts.join('\n\n') },
    ])

    const parsed = extractJSON(rawContent)
    if (!parsed) {
      console.error('❌ AI 返回内容无法解析为 JSON:', rawContent.slice(0, 300))
      return res.json(DEFAULT_SUMMARY)
    }

    res.json({
      basicInfo: {
        age: parsed.basicInfo?.age || DEFAULT_SUMMARY.basicInfo.age,
        gender: parsed.basicInfo?.gender || DEFAULT_SUMMARY.basicInfo.gender,
        medicalHistory: parsed.basicInfo?.medicalHistory || DEFAULT_SUMMARY.basicInfo.medicalHistory,
        allergyHistory: parsed.basicInfo?.allergyHistory || DEFAULT_SUMMARY.basicInfo.allergyHistory,
      },
      chiefComplaint: parsed.chiefComplaint || DEFAULT_SUMMARY.chiefComplaint,
      symptomDetails: {
        duration: parsed.symptomDetails?.duration || DEFAULT_SUMMARY.symptomDetails.duration,
        mainSymptoms: parsed.symptomDetails?.mainSymptoms || DEFAULT_SUMMARY.symptomDetails.mainSymptoms,
        fever: parsed.symptomDetails?.fever || DEFAULT_SUMMARY.symptomDetails.fever,
        medication: parsed.symptomDetails?.medication || DEFAULT_SUMMARY.symptomDetails.medication,
        associatedSymptoms: parsed.symptomDetails?.associatedSymptoms || DEFAULT_SUMMARY.symptomDetails.associatedSymptoms,
      },
      recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0
        ? parsed.recommendedDepartments
        : DEFAULT_SUMMARY.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0
        ? parsed.questionsForDoctor
        : DEFAULT_SUMMARY.questionsForDoctor,
      riskWarning: parsed.riskWarning || DEFAULT_SUMMARY.riskWarning,
    })
  } catch (err) {
    console.error('❌ /api/medical-summary 失败:', err.message)
    res.json(DEFAULT_SUMMARY)
  }
})

// 默认兜底报告解读
const DEFAULT_REPORT = {
  reportType: '检查报告',
  abnormalItems: [],
  summary: '当前报告内容有限，建议结合症状和医生判断进一步确认。',
  recommendedDepartments: ['全科'],
  questionsForDoctor: [
    '这些指标是否需要进一步复查？',
    '是否需要结合症状做进一步检查？',
    '日常需要注意哪些情况？',
  ],
  riskWarning: '如出现明显不适或症状加重，建议及时线下就医。',
}

const REPORT_SYSTEM_PROMPT = `你是医疗 App 中的 AI健康助手。请根据用户提供的检查报告文字，用通俗语言解释报告内容。

你不能替代医生诊断，不能直接判断用户患有某种疾病，不能开药。报告解读需要结合症状、病史和医生判断。

- 对于高于或低于正常范围的指标，需要逐一列出并通俗解释含义。
- 未发现明显异常时要说明"未发现明显异常指标"。
- 推荐科室要具体（如"血液科""内分泌科"），不能笼统写"内科"。
- riskWarning 要根据指标异常程度动态生成。

输出必须是严格 JSON，不要 markdown，不要代码块，不要解释文字。格式如下：
{
  "reportType": "报告类型（如血常规、肝功能等）",
  "abnormalItems": [
    { "name": "异常指标名称", "value": "指标数值", "meaning": "通俗解释含义" }
  ],
  "summary": "整体解读摘要（2-3句话）",
  "recommendedDepartments": ["建议科室1", "建议科室2"],
  "questionsForDoctor": ["问医生的问题1", "问题2", "问题3"],
  "riskWarning": "风险提醒"
}`

// 共享报告解读逻辑
async function analyzeReportText(reportText) {
  const rawContent = await callZhipu([
    { role: 'system', content: REPORT_SYSTEM_PROMPT },
    { role: 'user', content: '请解读以下检查报告：\n' + reportText },
  ])
  const parsed = extractJSON(rawContent)
  if (!parsed) {
    console.error('❌ AI 返回内容无法解析为 JSON:', rawContent.slice(0, 300))
    return null
  }
  return {
    reportType: parsed.reportType || DEFAULT_REPORT.reportType,
    abnormalItems: Array.isArray(parsed.abnormalItems) ? parsed.abnormalItems : DEFAULT_REPORT.abnormalItems,
    summary: parsed.summary || DEFAULT_REPORT.summary,
    recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0
      ? parsed.recommendedDepartments : DEFAULT_REPORT.recommendedDepartments,
    questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0
      ? parsed.questionsForDoctor : DEFAULT_REPORT.questionsForDoctor,
    riskWarning: parsed.riskWarning || DEFAULT_REPORT.riskWarning,
  }
}

// POST /api/report-analysis —— 文字报告解读（保留兼容）
app.post('/api/report-analysis', async (req, res) => {
  const { reportText } = req.body
  if (!reportText || !reportText.trim()) {
    return res.status(400).json({ error: 'reportText 不能为空' })
  }
  try {
    const result = await analyzeReportText(reportText)
    res.json(result || DEFAULT_REPORT)
  } catch (err) {
    console.error('❌ /api/report-analysis 失败:', err.message)
    res.json(DEFAULT_REPORT)
  }
})

const OCR_SYSTEM_PROMPT = '你是医疗报告 OCR 助手。请尽可能准确识别图片中的文字内容，重点提取：报告类型、检查项目名称、指标名称、指标数值、单位、参考范围、高低异常标记（↑、↓、H、L 等）。只输出识别到的报告文字内容，不要做医学诊断，不要解读，不要添加解释。'

// POST /api/ocr-report —— 图片上传 → OCR → 解读
app.post('/api/ocr-report', async (req, res) => {
  const { imageBase64 } = req.body

  if (!imageBase64) {
    return res.status(400).json({ error: 'imageBase64 不能为空' })
  }

  if (imageBase64.length > 50 * 1024 * 1024) {
    return res.status(400).json({ error: '图片过大，请上传小于 30MB 的图片' })
  }

  try {
    console.log('🔍 正在 OCR 识别报告图片...')
    const ocrText = await callZhipuVision(
      OCR_SYSTEM_PROMPT,
      '请识别这张医疗检查报告图片中的文字内容。',
      imageBase64
    )

    if (!ocrText || ocrText.trim().length < 5) {
      console.error('❌ OCR 识别结果为空或过短:', ocrText)
      return res.status(422).json({ error: '报告识别失败，请上传更清晰的图片' })
    }

    console.log('✅ OCR 识别完成 (' + ocrText.length + ' 字符)')
    console.log('📋 正在生成报告解读...')
    const analysis = await analyzeReportText(ocrText)

    res.json({ ocrText, ...(analysis || DEFAULT_REPORT) })
  } catch (err) {
    if (err.message === 'MISSING_KEY') {
      return res.status(500).json({ error: '请先配置智谱 API Key' })
    }
    console.error('❌ /api/ocr-report 失败:', err.message)
    res.status(502).json({ error: '报告识别失败，请上传更清晰的图片' })
  }
})

// 默认兜底报告摘要
const DEFAULT_REPORT_SUMMARY = {
  chiefComplaint: '基于检查报告的问诊咨询',
  reportSummary: '当前报告内容有限，建议结合症状和医生判断进一步确认。',
  abnormalItems: [],
  recommendedDepartments: ['全科'],
  questionsForDoctor: [
    '报告中的异常指标是否需要进一步复查？',
    '是否需要结合症状做进一步检查？',
    '日常需要注意哪些情况？',
  ],
  riskWarning: '如出现明显不适或症状加重，建议及时线下就医。',
}

const REPORT_SUMMARY_PROMPT = `你是医疗 App 中的 AI健康助手。请根据 OCR 识别文字和报告解读结果，生成一份用于问诊沟通的报告摘要。

摘要用于帮助用户向医生说明报告重点，不能替代医生诊断，不能直接判断疾病，不能开药。未提供的信息写"暂未提供"。

输出必须是严格 JSON，不要 markdown，不要代码块，不要解释文字。格式如下：
{
  "chiefComplaint": "基于报告的问诊目的（一句话）",
  "reportSummary": "报告重点摘要（2-3句话，用通俗语言总结最关键的发现）",
  "abnormalItems": ["异常指标1及简要说明", "异常指标2及简要说明"],
  "recommendedDepartments": ["建议科室1", "建议科室2"],
  "questionsForDoctor": ["问医生的问题1", "问题2", "问题3"],
  "riskWarning": "风险提醒"
}`

// POST /api/report-summary —— 生成报告问诊摘要
app.post('/api/report-summary', async (req, res) => {
  const { ocrText, analysisResult } = req.body

  if (!ocrText || !ocrText.trim()) {
    return res.status(400).json({ error: 'ocrText 不能为空' })
  }

  const contextParts = [`OCR 识别文字：\n${ocrText}`]
  if (analysisResult) {
    contextParts.push(`报告解读结果：\n${JSON.stringify(analysisResult)}`)
  }

  try {
    const rawContent = await callZhipu([
      { role: 'system', content: REPORT_SUMMARY_PROMPT },
      { role: 'user', content: contextParts.join('\n\n') },
    ])

    const parsed = extractJSON(rawContent)
    if (!parsed) {
      console.error('❌ AI 返回内容无法解析为 JSON:', rawContent.slice(0, 300))
      return res.json(DEFAULT_REPORT_SUMMARY)
    }

    res.json({
      chiefComplaint: parsed.chiefComplaint || DEFAULT_REPORT_SUMMARY.chiefComplaint,
      reportSummary: parsed.reportSummary || DEFAULT_REPORT_SUMMARY.reportSummary,
      abnormalItems: Array.isArray(parsed.abnormalItems) ? parsed.abnormalItems : DEFAULT_REPORT_SUMMARY.abnormalItems,
      recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0
        ? parsed.recommendedDepartments : DEFAULT_REPORT_SUMMARY.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0
        ? parsed.questionsForDoctor : DEFAULT_REPORT_SUMMARY.questionsForDoctor,
      riskWarning: parsed.riskWarning || DEFAULT_REPORT_SUMMARY.riskWarning,
    })
  } catch (err) {
    console.error('❌ /api/report-summary 失败:', err.message)
    res.json(DEFAULT_REPORT_SUMMARY)
  }
})

// POST /api/regeo —— 高德逆地理编码
app.post('/api/regeo', async (req, res) => {
  const { latitude, longitude } = req.body || {}
  if (latitude == null || longitude == null) {
    return res.status(400).json({ ok: false, error: 'Missing latitude or longitude' })
  }
  const apiKey = process.env.AMAP_API_KEY
  if (!apiKey) {
    console.error('❌ Missing AMAP_API_KEY')
    return res.json({ ok: false, error: 'Missing AMAP_API_KEY' })
  }
  try {
    const url = `https://restapi.amap.com/v3/geocode/regeo?key=${apiKey}&location=${longitude},${latitude}&extensions=base&output=JSON`
    const resp = await fetch(url)
    const data = await resp.json()
    if (data.status !== '1' || !data.regeocode) {
      return res.json({ ok: false, error: 'Failed to resolve location' })
    }
    const addr = data.regeocode.addressComponent || {}
    const city = addr.city || addr.province || ''
    const resolvedCity = (Array.isArray(city) ? city[0] : city) || addr.province || ''
    res.json({ ok: true, city: resolvedCity, province: addr.province || '', district: addr.district || '', formattedAddress: data.regeocode.formatted_address || '' })
  } catch (err) {
    console.error('❌ /api/regeo error:', err.message)
    res.json({ ok: false, error: 'Failed to resolve location' })
  }
})

app.listen(PORT, () => {
  const hasKey = !!process.env.ZHIPU_API_KEY
  console.log(`✅ AI 健康助手后端已启动：http://localhost:${PORT}`)
  console.log(`📡 POST /api/chat 已就绪（${hasKey ? '智谱 GLM-4-Flash 真实模式' : '⚠️ 未配置 API Key'})`)
})
