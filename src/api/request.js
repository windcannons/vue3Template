// 对 axios 进行二次封装：统一 baseURL / token / 响应解包 / 错误提示
import axios from 'axios'
import { ElMessage, ElLoading } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/loading/style/css'

// 响应包装约定，可通过 .env 覆盖（适配 { code, msg, data } 等后端）
const SUCCESS_CODE = Number(import.meta.env.VITE_API_SUCCESS_CODE ?? 200)
const CODE_FIELD = import.meta.env.VITE_API_CODE_FIELD || 'code'
const MESSAGE_FIELD = import.meta.env.VITE_API_MESSAGE_FIELD || 'message'
const DATA_FIELD = import.meta.env.VITE_API_DATA_FIELD || 'data'
// 登录页路径；留空时 401 只清理 token，不跳转
const LOGIN_PATH = import.meta.env.VITE_LOGIN_PATH || ''
const TOKEN_COOKIE = import.meta.env.VITE_TOKEN_COOKIE || 'token'

const requests = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: Number(import.meta.env.VITE_API_TIMEOUT || 15000)
})

/** @param {string} name */
function getCookie(name) {
  const prefix = `${name}=`
  const item = document.cookie
    .split(';')
    .map((value) => value.trim())
    .find((value) => value.startsWith(prefix))
  return item ? decodeURIComponent(item.slice(prefix.length)) : ''
}

/**
 * @param {string} name
 * @param {string} value
 * @param {number} [days]
 */
function setCookie(name, value, days = 1) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString()
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires}; SameSite=Lax${secure}`
}

/** @param {string} name */
function clearCookie(name) {
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
}

function handleUnauthorized() {
  clearCookie(TOKEN_COOKIE)
  if (LOGIN_PATH && window.location.pathname !== LOGIN_PATH) {
    window.location.replace(LOGIN_PATH)
  }
}

// 全局 Loading：并发请求计数，归零后关闭；单个请求可传 silent: true 关闭
let loadingCount = 0
/** @type {ReturnType<typeof ElLoading.service> | null} */
let loadingInstance = null

/** @param {(import('axios').AxiosRequestConfig & { silent?: boolean }) | undefined} config */
function showLoading(config) {
  if (!config || config.silent) return
  loadingCount += 1
  if (!loadingInstance) {
    loadingInstance = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.3)'
    })
  }
}

/** @param {(import('axios').AxiosRequestConfig & { silent?: boolean }) | undefined} config */
function hideLoading(config) {
  if (!config || config.silent) return
  loadingCount = Math.max(0, loadingCount - 1)
  if (loadingCount === 0 && loadingInstance) {
    loadingInstance.close()
    loadingInstance = null
  }
}

// 请求拦截器：统一携带 token
requests.interceptors.request.use(
  (config) => {
    showLoading(config)
    const token = getCookie(TOKEN_COOKIE)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    hideLoading(error.config)
    return Promise.reject(error)
  }
)

// 响应拦截器：写回 token、统一解包、统一报错
requests.interceptors.response.use(
  (response) => {
    hideLoading(response.config)
    // 后端通过响应头下发 token 时，写入 Cookie
    const token = response.headers.authorization
    if (token) {
      setCookie(TOKEN_COOKIE, token.replace(/^Bearer\s+/i, ''))
    }

    // 文件流不做解包
    const responseType = response.config.responseType
    if (responseType === 'blob' || responseType === 'arraybuffer') {
      return response
    }

    const payload = response.data
    // 非包装结构（如第三方接口）原样返回
    if (!payload || typeof payload !== 'object' || !(CODE_FIELD in payload)) {
      return payload
    }

    if (Number(payload[CODE_FIELD]) === SUCCESS_CODE) {
      return payload[DATA_FIELD]
    }

    const message = payload[MESSAGE_FIELD] || payload.message || payload.msg || '请求失败'
    if (Number(payload[CODE_FIELD]) === 401) {
      handleUnauthorized()
    }
    ElMessage.error(message)
    return Promise.reject(new Error(message))
  },
  (error) => {
    hideLoading(error.config)
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    const status = error.response?.status
    const data = error.response?.data || {}
    const message =
      data[MESSAGE_FIELD] || data.message || (status ? `请求失败（${status}）` : '网络异常')

    if (status === 401) {
      handleUnauthorized()
    }
    ElMessage.error(message)
    return Promise.reject(new Error(message))
  }
)

export default requests
