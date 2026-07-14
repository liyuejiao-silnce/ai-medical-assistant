import { HOT_CITIES } from './cityData'

const LS_KEY = 'selectedCity'
const DEFAULT_CITY = '北京市'

export function getSavedCity() {
  try { const c = localStorage.getItem(LS_KEY); return c || DEFAULT_CITY } catch { return DEFAULT_CITY }
}
export function saveCity(city) { try { localStorage.setItem(LS_KEY, city) } catch {} }

/**
 * 获取当前城市（优先真实定位 → IP 兜底）
 */
export async function getCurrentLocationCity() {
  // 方式 1：浏览器 GPS → /api/regeo
  try {
    const coords = await new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('NOT_SUPPORTED')); return }
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000, enableHighAccuracy: false })
    })
    const { latitude, longitude } = coords.coords
    console.log('[定位] GPS 成功:', latitude, longitude)

    const res = await fetch('/api/regeo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ latitude, longitude }),
      signal: AbortSignal.timeout(10000),
    })
    const data = await res.json()
    if (data.ok && data.city) {
      console.log('[定位] 解析城市:', data.city, data.district)
      return { city: data.city, district: data.district, province: data.province }
    }
    console.warn('[定位] regeo 返回失败:', data.error)
  } catch (gpsErr) {
    if (gpsErr.code === 1) {
      console.warn('[定位] 用户拒绝定位权限')
      throw new Error('PERMISSION_DENIED')
    }
    console.warn('[定位] GPS 失败:', gpsErr.message)
  }

  // 方式 2：IP 定位兜底
  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(5000) })
    if (res.ok) {
      const d = await res.json()
      const ipCity = d.city
      if (ipCity && HOT_CITIES.includes(ipCity)) {
        console.log('[定位] IP 定位:', ipCity)
        return { city: ipCity, district: '', province: d.region || '' }
      }
    }
  } catch (e) { console.warn('[定位] IP 失败:', e.message) }

  // 方式 3：已保存城市
  console.log('[定位] 使用已保存城市')
  return { city: getSavedCity() || DEFAULT_CITY, district: '', province: '' }
}
