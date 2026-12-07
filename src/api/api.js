// API 统一出口：聚合 src/api/list 下的接口模块
// gen-api 生成的 barrel 位于 src/api/list/index.{js,ts}，这里排除它，避免重复聚合
const modules = /** @type {Record<string, { default?: unknown }>} */ (
  import.meta.glob('./list/*.js', { eager: true })
)

const api = Object.fromEntries(
  Object.entries(modules)
    .filter(([file]) => !file.endsWith('/index.js'))
    .map(([file, mod]) => [file.replace(/^\.\/list\/(.*)\.js$/, '$1'), mod.default ?? mod])
)

export default api
