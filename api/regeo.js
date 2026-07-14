const AMAP_REGEO_URL = 'https://restapi.amap.com/v3/geocode/regeo'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()

  // GET 健康检查
  if (req.method === 'GET') {
    return res.json({ ok: true, message: 'Regeo API is running', hasKey: !!process.env.AMAP_API_KEY })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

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
    const url = `${AMAP_REGEO_URL}?key=${apiKey}&location=${longitude},${latitude}&extensions=base&output=JSON`
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) })

    if (!response.ok) {
      console.error('❌ Amap API error:', response.status)
      return res.json({ ok: false, error: 'Failed to resolve location' })
    }

    const data = await response.json()
    if (data.status !== '1' || !data.regeocode) {
      console.error('❌ Amap API unexpected response:', JSON.stringify(data).slice(0, 300))
      return res.json({ ok: false, error: 'Failed to resolve location' })
    }

    const addr = data.regeocode.addressComponent || {}
    const city = addr.city || addr.province || ''
    // 高德返回的 city 可能是空数组（直辖市），此时用 province
    const resolvedCity = (Array.isArray(city) ? city[0] : city) || addr.province || ''
    const district = addr.district || ''
    const province = addr.province || ''

    return res.json({
      ok: true,
      city: resolvedCity,
      province: province,
      district: district,
      formattedAddress: data.regeocode.formatted_address || '',
    })
  } catch (err) {
    console.error('❌ /api/regeo error:', err.message)
    return res.json({ ok: false, error: 'Failed to resolve location' })
  }
}
