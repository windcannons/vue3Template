<template>
  <div class="app-container py-32">
    <div class="mx-auto max-w-720">
      <div class="mb-24 text-center">
        <span class="tag">自定义指令 + 防抖</span>
        <h1 class="mt-12 text-28 font-bold text-gray-900">表单输入示例</h1>
        <p class="mt-8 text-14 text-muted">
          输入手机号失焦校验（v-is-phone），输入内容 500ms 防抖后回显
        </p>
      </div>

      <div class="app-card p-24">
        <label class="text-13 text-gray-600">手机号 / 任意文本</label>
        <input v-is-phone type="text" class="form-input" placeholder="请输入内容" @input="setInp" />
        <div class="mt-24 rounded-12 bg-gray-50 p-24 text-center">
          <p class="text-12 text-gray-400">实时回显</p>
          <p class="mt-8 text-28">{{ text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { debounceFn } from '@/plugins/utils'

const text = ref('😊')

// 方法触发的防抖，可手动配置时间
const setInp = debounceFn((e: Event) => {
  text.value = (e.target as HTMLInputElement).value
}, 500)
</script>

<style scoped lang="less">
.form-input {
  width: 100%;
  height: 44px;
  margin-top: 8px;
  padding: 0 16px;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #16a34a;
  }

  &.error {
    border-color: #ef4444;
  }
}
</style>
