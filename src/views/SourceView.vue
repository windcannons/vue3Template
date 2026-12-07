<template>
  <div class="app-container space-y-32 py-32">
    <section class="text-center">
      <span class="tag">JS 封装</span>
      <h1 class="mt-12 text-28 font-bold text-gray-900 sm:text-36">封装方法一览</h1>
      <p class="mt-8 text-14 text-muted">
        共 {{ totalModules }} 个模块 · {{ totalExports }} 个导出方法，源码由 Vite
        <code class="inline-code">?raw</code> 直接读取，与工程实现保持一致
      </p>
    </section>

    <section v-for="group in groups" :key="group.title" class="space-y-16">
      <div>
        <h2 class="text-22 font-bold text-gray-900">{{ group.title }}</h2>
        <p class="mt-6 text-13 text-muted">{{ group.desc }}</p>
      </div>

      <div class="grid gap-16 lg:grid-cols-2">
        <div
          v-for="item in group.modules"
          :key="item.file"
          class="app-card flex min-w-0 flex-col p-24"
        >
          <div class="flex-between">
            <h3 class="text-16 font-semibold">{{ item.title }}</h3>
            <span class="tag">{{ item.tag }}</span>
          </div>
          <p class="mt-4 font-mono text-12 text-gray-400">{{ item.file }}</p>
          <p class="mt-6 text-13 text-muted">{{ item.desc }}</p>

          <ul class="mt-12 flex flex-wrap gap-6">
            <li v-for="api in item.exports" :key="api" class="api-chip">
              {{ api }}
            </li>
          </ul>

          <CodeBlock class="mt-16" :title="item.file" :lang="item.lang || 'js'" :code="item.code" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import CodeBlock from '@/components/CodeBlock.vue'

// 直接读取源码，避免展示内容与实现脱节
import requestRaw from '@/api/request.js?raw'
import apiRaw from '@/api/api.js?raw'
import reportTypeListRaw from '@/api/list/reportTypeList.js?raw'
import encryptionRaw from '@/api/encryptionValue.js?raw'
import utilsRaw from '@/plugins/utils.js?raw'
import isPhoneRaw from '@/utils/isPhone.js?raw'
import busRaw from '@/bus/index.js?raw'
import storeRaw from '@/stores/counter.js?raw'
import routerRaw from '@/router/index.js?raw'
import mainRaw from '@/main.js?raw'

const groups = [
  {
    title: '请求与接口',
    desc: '统一的 Axios 实例、接口聚合与示例接口模块',
    modules: [
      {
        title: 'Axios 请求封装',
        tag: 'request',
        file: 'src/api/request.js',
        desc: '统一 baseURL / Bearer token / 响应解包 / 全局 Loading / 401 处理 / 错误提示，可用 silent 关闭单个请求的 Loading',
        exports: [
          'requests',
          'requests.get()',
          'requests.post()',
          'requests.put()',
          'requests.delete()'
        ],
        code: requestRaw
      },
      {
        title: '接口自动聚合',
        tag: 'gen-api',
        file: 'src/api/api.js',
        desc: '通过 import.meta.glob 自动收集 src/api/list 下的接口模块，key 为文件名，无需手动注册',
        exports: ['api（聚合对象）'],
        code: apiRaw
      },
      {
        title: '示例接口模块',
        tag: 'api',
        file: 'src/api/list/reportTypeList.js',
        desc: 'gen-api 生成的接口模块示例，调用封装后的 requests 发起 GET 请求',
        exports: ['reportTypeList(data)'],
        code: reportTypeListRaw
      },
      {
        title: 'AES 加解密',
        tag: 'crypto',
        file: 'src/api/encryptionValue.js',
        desc: '基于 crypto-js 的 AES-CBC 加解密，密钥与 IV 从 .env 注入；当前模板未接入业务，可按需使用',
        exports: ['encryptionValue(value, key?, iv?)', 'decryptionValue(value, key?, iv?)'],
        code: encryptionRaw
      }
    ]
  },
  {
    title: '工具与全局能力',
    desc: '通用函数、全局指令与跨组件通信',
    modules: [
      {
        title: '防抖 / 节流',
        tag: 'utils',
        file: 'src/plugins/utils.js',
        desc: 'debounceFn 连续触发只执行最后一次；throttleFn 在时间间隔内最多执行一次',
        exports: ['debounceFn(fn, delay)', 'throttleFn(fn, delay)'],
        code: utilsRaw
      },
      {
        title: '手机号校验指令',
        tag: 'directive',
        file: 'src/utils/isPhone.js',
        desc: '全局指令 v-is-phone：失焦校验手机号，非法时标红并提示，重新输入后自动清除错误态',
        exports: ['isPhone（v-is-phone）'],
        code: isPhoneRaw
      },
      {
        title: '全局事件总线',
        tag: 'mitt',
        file: 'src/bus/index.js',
        desc: '基于 mitt 的轻量事件总线，用于跨组件通信（Header 的消息提示即使用它）',
        exports: ['bus.on(event, handler)', 'bus.off(event, handler)', 'bus.emit(event, payload)'],
        code: busRaw
      }
    ]
  },
  {
    title: '状态、路由与应用入口',
    desc: 'Pinia 持久化、路由守卫与全局异常兜底',
    modules: [
      {
        title: 'Pinia Store',
        tag: 'store',
        file: 'src/stores/counter.js',
        desc: '计数状态与自增方法，通过 pinia-plugin-persistedstate 持久化到 localStorage',
        exports: ['useUserStore().count', 'useUserStore().increment()'],
        code: storeRaw
      },
      {
        title: '路由配置与守卫',
        tag: 'router',
        file: 'src/router/index.js',
        desc: '嵌套布局路由、滚动复位，以及维护 routeLoading 的全局守卫（含路由错误处理）',
        exports: ['router', 'beforeEach', 'afterEach', 'onError'],
        code: routerRaw
      },
      {
        title: '应用入口',
        tag: 'main',
        file: 'src/main.js',
        desc: '注册 Pinia 持久化插件与全局指令，并设置全局错误处理，统一提示未捕获异常',
        exports: ["app.directive('isPhone')", 'app.config.errorHandler'],
        code: mainRaw
      }
    ]
  }
]

const totalModules = groups.reduce((sum, group) => sum + group.modules.length, 0)
const totalExports = groups.reduce(
  (sum, group) => sum + group.modules.reduce((count, item) => count + item.exports.length, 0),
  0
)
</script>

<style scoped lang="less">
.inline-code {
  padding: 1px 6px;
  border-radius: 4px;
  background: #f3f4f6;
  color: #15803d;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
}

.api-chip {
  padding: 2px 8px;
  border-radius: 6px;
  background: #f0fdf4;
  color: #15803d;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.6;
}
</style>
