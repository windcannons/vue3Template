<template>
  <div class="app-container space-y-48 py-32">
    <!-- Hero -->
    <section class="hero">
      <span class="hero-glow glow-1" />
      <span class="hero-glow glow-2" />
      <div class="relative z-10">
        <span class="hero-badge">Vue 3 · 开箱即用</span>
        <h1 class="mt-16 text-32 font-bold leading-tight sm:text-40 md:text-48">Vue3 初始化模板</h1>
        <p class="mt-12 max-w-640 text-15 opacity-90 sm:text-16">
          Vue 3 + Vite + Element Plus + Pinia + UnoCSS，已内置请求封装、按需加载、布局与示例页面
        </p>
        <div class="mt-24 flex flex-wrap gap-12">
          <RouterLink to="/details" class="hero-btn hero-btn-primary"> 查看示例页面 → </RouterLink>
          <a href="#demos" class="hero-btn hero-btn-ghost"> 浏览组件演示 </a>
        </div>
      </div>
    </section>

    <!-- 组件演示 -->
    <section id="demos" class="space-y-16">
      <div>
        <h2 class="text-22 font-bold text-gray-900">模板能力</h2>
        <p class="mt-6 text-13 text-muted">几个开箱即用的能力演示，可直接替换为业务内容</p>
      </div>

      <div class="grid gap-16 lg:grid-cols-2">
        <!-- 状态管理 + 事件总线 -->
        <div class="app-card flex min-w-0 flex-col p-24">
          <div class="flex-between">
            <h3 class="text-16 font-semibold">状态管理 + 事件总线</h3>
            <span class="tag">Pinia + mitt</span>
          </div>
          <p class="mt-6 text-13 text-muted">点击按钮写入 Store，并通过事件总线通知 Header</p>
          <div class="flex-center flex-1 flex-col py-32">
            <span class="text-40 font-bold text-primary">{{ userStore.count }}</span>
            <el-button class="mt-16" type="success" size="large" round @click="add">
              点击 +1
            </el-button>
          </div>
        </div>

        <!-- 轮播 -->
        <div class="app-card flex min-w-0 flex-col p-24">
          <div class="flex-between">
            <h3 class="text-16 font-semibold">轮播组件</h3>
            <span class="tag">Swiper 11</span>
          </div>
          <p class="mt-6 text-13 text-muted">已封装在 MySwiper，自动播放 + 分页器</p>
          <div class="mt-16 min-w-0 flex-1">
            <MySwiper />
          </div>
        </div>
      </div>

      <!-- 图表 -->
      <div class="app-card p-24">
        <div class="flex-between">
          <h3 class="text-16 font-semibold">数据可视化</h3>
          <span class="tag">ECharts · 按需引入</span>
        </div>
        <p class="mt-6 text-13 text-muted">echarts/core 按需注册，窗口尺寸变化时自动重绘</p>
        <MyEcharts />
      </div>
    </section>

    <!-- 技术栈 -->
    <section class="space-y-16">
      <div>
        <h2 class="text-22 font-bold text-gray-900">技术栈</h2>
        <p class="mt-6 text-13 text-muted">脚手架默认集成的核心依赖</p>
      </div>
      <div class="app-card flex flex-wrap justify-center gap-10 p-24">
        <span v-for="tech in techStack" :key="tech" class="tech-chip">
          {{ tech }}
        </span>
      </div>
    </section>

    <!-- 快速上手 -->
    <section class="space-y-16">
      <div>
        <h2 class="text-22 font-bold text-gray-900">快速上手</h2>
        <p class="mt-6 text-13 text-muted">两条命令即可启动开发服务</p>
      </div>
      <div class="app-card overflow-hidden p-0">
        <div
          class="flex items-center gap-8 border-b border-solid border-gray-200 bg-gray-50 px-16 py-12"
        >
          <span class="term-dot bg-red-400" />
          <span class="term-dot bg-yellow-400" />
          <span class="term-dot bg-green-400" />
          <span class="ml-8 text-12 text-muted">终端</span>
        </div>
        <div class="bg-gray-900 px-16 py-16 font-mono text-13 leading-loose text-gray-100">
          <p><span class="text-green-400">$</span> pnpm install</p>
          <p><span class="text-green-400">$</span> pnpm dev</p>
          <p class="text-gray-400"># 浏览器打开 http://localhost:5174</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// 调用 store 示例
import { useUserStore } from '@/stores/counter'
import bus from '@/bus/index.js'

const userStore = useUserStore()

const techStack = [
  'Vue 3.5',
  'Vite 6',
  'Element Plus',
  'Pinia 3',
  'UnoCSS',
  'Axios',
  'ECharts',
  'Swiper 11'
]

const add = () => {
  userStore.increment()
  // 全局事件总线传参，Header 会展示收到的消息
  bus.emit('msg', { name: '小黑' })
}
</script>

<style scoped lang="less">
.hero {
  position: relative;
  overflow: hidden;
  padding: 48px;
  border-radius: 16px;
  color: #fff;
  background: linear-gradient(135deg, #16a34a 0%, #15803d 55%, #166534 100%);
  box-shadow: 0 16px 40px rgba(22, 163, 74, 0.18);
}

.hero-badge {
  display: inline-block;
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 12px;
  backdrop-filter: blur(4px);
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.hero-btn-primary {
  background: #fff;
  color: #15803d;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);

  &:hover {
    background: #f0fdf4;
  }
}

.hero-btn-ghost {
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.12);

  &:hover {
    background: rgba(255, 255, 255, 0.22);
  }
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  background: #fff;
  filter: blur(80px);
  opacity: 0.12;
}

.glow-1 {
  top: -80px;
  right: -80px;
  width: 320px;
  height: 320px;
}

.glow-2 {
  bottom: -90px;
  left: -60px;
  width: 240px;
  height: 240px;
}

.term-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

@media (max-width: 640px) {
  .hero {
    padding: 28px 20px;
  }
}
</style>
