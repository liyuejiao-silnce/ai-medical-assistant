/**
 * API 地址统一管理
 * 本地开发：Vite 代理自动转发 /api → localhost:3001
 * 生产部署：设置 VITE_API_BASE_URL 指向后端地址
 */
const BASE = import.meta.env.VITE_API_BASE_URL || ''

export function apiUrl(path) {
  return BASE + path
}
