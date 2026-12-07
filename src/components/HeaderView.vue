<template>
  <header class="sticky top-0 z-30 border-b border-solid border-gray-200 bg-white">
    <div class="app-container flex h-64 items-center justify-between">
      <div class="flex items-center gap-24">
        <RouterLink to="/" class="flex items-center gap-8 text-18 font-bold text-gray-900">
          <img src="../assets/logo.svg" class="h-28 w-28" alt="logo" />
          <span class="hidden sm:inline">Vue3 Template</span>
        </RouterLink>
        <nav class="flex items-center gap-4 text-14">
          <RouterLink to="/" class="nav-link" exact-active-class="nav-link-active">
            首页
          </RouterLink>
          <RouterLink to="/details" class="nav-link" active-class="nav-link-active">
            详情
          </RouterLink>
          <RouterLink to="/components" class="nav-link" active-class="nav-link-active">
            组件
          </RouterLink>
          <RouterLink to="/source" class="nav-link" active-class="nav-link-active">
            封装
          </RouterLink>
        </nav>
      </div>
      <div class="flex items-center gap-12">
        <span v-if="busMsg" class="bus-msg"> 收到：{{ busMsg }} </span>
        <span class="hidden lg:block">
          <el-input v-model="input3" class="w-240" placeholder="搜索示例" :prefix-icon="Search" />
        </span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
import bus from '../bus'

const busMsg = ref('')
const input3 = ref('')

const processMsg = (val) => {
  busMsg.value = val?.name || ''
}

onMounted(() => {
  // 接收全局事件总线
  bus.on('msg', processMsg)
})

onUnmounted(() => {
  // 组件卸载时解绑，避免监听器累积
  bus.off('msg', processMsg)
})
</script>

<style scoped lang="less">
.nav-link {
  padding: 6px 12px;
  border-radius: 8px;
  color: #4b5563;
  transition: all 0.2s;

  &:hover {
    background: #f3f4f6;
  }
}

.nav-link-active {
  color: #15803d;
  font-weight: 600;
  background: #f0fdf4;
}

.bus-msg {
  padding: 3px 10px;
  border-radius: 999px;
  background: #f0fdf4;
  color: #15803d;
  font-size: 12px;
  white-space: nowrap;
}
</style>
