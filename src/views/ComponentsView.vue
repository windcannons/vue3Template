<template>
  <div class="app-container space-y-32 py-32">
    <!-- 页面说明 -->
    <section class="text-center">
      <span class="tag">组件演示</span>
      <h1 class="mt-12 text-28 font-bold text-gray-900 sm:text-36">封装组件使用示例</h1>
      <p class="mt-8 text-14 text-muted">
        每个组件都提供实时效果与使用方式，按示例复制即可接入业务
      </p>
    </section>

    <!-- 页面级组件 -->
    <section class="grid gap-16 lg:grid-cols-2">
      <!-- MySwiper -->
      <div class="app-card flex min-w-0 flex-col p-24">
        <div class="flex-between">
          <h3 class="text-16 font-semibold">MySwiper 轮播</h3>
          <span class="tag">Swiper 11</span>
        </div>
        <p class="mt-6 text-13 text-muted">自动播放、循环轮播、分页器，卸载时自动销毁实例</p>
        <div class="mt-16 w-full min-w-0">
          <MySwiper />
        </div>
        <CodeBlock class="mt-16" title="MySwiper 使用方式" lang="vue" :code="swiperUsage" />
      </div>

      <!-- MyEcharts -->
      <div class="app-card flex min-w-0 flex-col p-24">
        <div class="flex-between">
          <h3 class="text-16 font-semibold">MyEcharts 图表</h3>
          <span class="tag">按需引入</span>
        </div>
        <p class="mt-6 text-13 text-muted">echarts/core 按需注册，容器尺寸变化时自动重绘</p>
        <div class="mt-16 w-full min-w-0">
          <MyEcharts />
        </div>
        <CodeBlock class="mt-16" title="MyEcharts 使用方式" lang="vue" :code="echartsUsage" />
      </div>
    </section>

    <!-- 通用组件 -->
    <section class="grid gap-16 lg:grid-cols-2">
      <!-- CodeBlock -->
      <div class="app-card flex min-w-0 flex-col p-24">
        <div class="flex-between">
          <h3 class="text-16 font-semibold">CodeBlock 代码块</h3>
          <span class="tag">展示组件</span>
        </div>
        <p class="mt-6 mb-16 text-13 text-muted">
          传入代码字符串即可展示，支持行数统计、展开收起与一键复制
        </p>
        <CodeBlock title="hello.js" lang="js" :code="helloCode" />
        <CodeBlock class="mt-16" title="CodeBlock 使用方式" lang="vue" :code="codeBlockUsage" />
      </div>

      <!-- 布局组件 -->
      <div class="app-card flex min-w-0 flex-col p-24">
        <div class="flex-between">
          <h3 class="text-16 font-semibold">HeaderView / FooterView</h3>
          <span class="tag">布局组件</span>
        </div>
        <p class="mt-6 mb-16 text-13 text-muted">
          已挂载在 DefaultLayout，页面顶部导航与底部版权即实际效果
        </p>
        <CodeBlock title="layouts/DefaultLayout.vue（结构）" lang="vue" :code="layoutUsage" />
      </div>
    </section>
  </div>
</template>

<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import MySwiper from '@/components/MySwiper.vue'
import MyEcharts from '@/components/MyEcharts.vue'

// 组件使用示例（拆分结束标签，避免被 SFC 解析为脚本结束）
const SCRIPT_END = '</scr' + 'ipt>'

const swiperUsage = `<script setup>
import MySwiper from '@/components/MySwiper.vue'
${SCRIPT_END}

<template>
  <MySwiper />
</template>`

const echartsUsage = `<script setup>
import MyEcharts from '@/components/MyEcharts.vue'
${SCRIPT_END}

<template>
  <MyEcharts />
</template>`

const helloCode = `export const hello = (name) => {
  console.log(\`Hello, \${name}!\`)
}`

const codeBlockUsage = `<CodeBlock
  title="hello.js"
  lang="js"
  :code="helloCode"
/>`

const layoutUsage = `<template>
  <div class="flex min-h-screen flex-col">
    <HeaderView />
    <main class="flex-1">
      <RouterView />
    </main>
    <FooterView />
  </div>
</template>`
</script>
