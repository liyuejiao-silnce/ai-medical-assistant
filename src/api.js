/**
 * API 地址：本地开发走 Vite 代理，Vercel 部署走同域 Serverless Functions
 */
export function apiUrl(path) {
  return path
}

/**
 * 统一 API 请求封装
 */
export async function apiFetch(path, options = {}) {
  const url = apiUrl(path)
  const body = options.body

  console.log('[API] 开始请求', path, body ? JSON.parse(body).message || '(body)' : '')

  let res
  try {
    res = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch (e) {
    console.error('[API] fetch 网络错误:', e.message, '| url:', url)
    throw new Error('NETWORK_ERROR')
  }

  const data = await res.json().catch(() => ({}))
  console.log('[API]', path, '返回', res.status, data)

  if (!res.ok) {
    console.error('[API]', path, 'HTTP', res.status, '|', data.error || data.detail || '')
    const err = new Error(data.error || data.detail || `HTTP ${res.status}`)
    err.status = res.status
    throw err
  }

  return data
}
