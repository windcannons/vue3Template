import axios from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import requests from '../src/api/request'

const { loadingClose, messageError } = vi.hoisted(() => ({
  loadingClose: vi.fn(),
  messageError: vi.fn()
}))

vi.mock('element-plus', () => ({
  ElLoading: { service: vi.fn(() => ({ close: loadingClose })) },
  ElMessage: { error: messageError }
}))
vi.mock('element-plus/es/components/message/style/css', () => ({}))
vi.mock('element-plus/es/components/loading/style/css', () => ({}))

let cookie = ''
let replaceMock

function createResponse(config, data, status = 200) {
  return { config, data, headers: {}, status, statusText: 'OK' }
}

describe('request', () => {
  beforeEach(() => {
    cookie = 'token=abc'
    replaceMock = vi.fn()
    messageError.mockClear()
    loadingClose.mockClear()
    vi.stubGlobal('document', {
      get cookie() {
        return cookie
      },
      set cookie(value) {
        cookie = value
      }
    })
    vi.stubGlobal('window', {
      location: { pathname: '/', protocol: 'http:', replace: replaceMock }
    })
  })

  it('携带 token 并解包成功响应', async () => {
    let requestConfig
    const result = await requests.get('/success', {
      silent: true,
      adapter: async (config) => {
        requestConfig = config
        return createResponse(config, { code: 200, message: 'ok', data: { id: 1 } })
      }
    })

    expect(result).toEqual({ id: 1 })
    expect(requestConfig.headers.Authorization).toBe('Bearer abc')
  })

  it('HTTP 401 清理 token 并返回后端错误信息', async () => {
    const task = requests.get('/http-401', {
      silent: true,
      adapter: async (config) => {
        const response = createResponse(config, { message: 'HTTP 未登录' }, 401)
        throw new axios.AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, null, response)
      }
    })

    await expect(task).rejects.toThrow('HTTP 未登录')
    expect(cookie).toContain('token=;')
    expect(messageError).toHaveBeenCalledWith('HTTP 未登录')
  })

  it('业务 401 同样清理 token', async () => {
    const task = requests.get('/business-401', {
      silent: true,
      adapter: async (config) => createResponse(config, { code: 401, message: '业务未登录' })
    })

    await expect(task).rejects.toThrow('业务未登录')
    expect(cookie).toContain('token=;')
    expect(messageError).toHaveBeenCalledWith('业务未登录')
  })
})
