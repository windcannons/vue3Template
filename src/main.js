import './assets/main.less'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import isPhone from './utils/isPhone'
// Element Plus 组件与样式由 unplugin-vue-components 按需引入
import 'virtual:uno.css'

const Pinia = createPinia()
Pinia.use(piniaPluginPersistedstate)

const app = createApp(App)
app.use(Pinia)
app.use(router)
// 全局注册自定义指令
app.directive('isPhone', isPhone)

// 全局错误兜底：渲染、生命周期、事件中的未捕获异常
app.config.errorHandler = (
  /** @type {unknown} */ err,
  /** @type {import('vue').ComponentPublicInstance | null} */ _instance,
  /** @type {string} */ info
) => {
  console.error('[全局异常]', info, err)
  ElMessage.error('页面发生异常，请稍后重试')
}

app.mount('#app')
