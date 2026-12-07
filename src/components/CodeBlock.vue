<template>
  <div class="code-block">
    <div class="code-head">
      <div class="flex items-center gap-6">
        <span class="code-dot bg-red-400" />
        <span class="code-dot bg-yellow-400" />
        <span class="code-dot bg-green-400" />
        <span class="ml-6 font-mono text-12 text-gray-100">{{ title }}</span>
      </div>
      <div class="flex items-center gap-10">
        <span class="text-12 text-gray-400">{{ lang }} · {{ lineCount }} 行</span>
        <button type="button" class="code-btn" @click="expanded = !expanded">
          {{ expanded ? '收起' : '展开' }}
        </button>
        <button type="button" class="code-btn" @click="copy">
          {{ copied ? '已复制' : '复制' }}
        </button>
      </div>
    </div>
    <pre class="code-body" :class="{ 'is-collapsed': !expanded }"><code>{{ code }}</code></pre>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  lang: {
    type: String,
    default: 'js'
  },
  code: {
    type: String,
    default: ''
  }
})

const lineCount = computed(() => props.code.split('\n').length)
// 短代码默认展开，长代码默认收起
const expanded = ref(lineCount.value <= 40)
const copied = ref(false)

const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    // 剪贴板不可用时静默失败
  }
}
</script>

<style scoped lang="less">
.code-block {
  overflow: hidden;
  border-radius: 12px;
  background: #0f172a;
}

.code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: #1e293b;
}

.code-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.code-btn {
  padding: 2px 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  color: #cbd5e1;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #22c55e;
    color: #4ade80;
  }
}

.code-body {
  max-height: 460px;
  margin: 0;
  padding: 16px;
  overflow: auto;
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.7;
  white-space: pre;
  tab-size: 4;

  &.is-collapsed {
    max-height: 168px;
  }
}
</style>
