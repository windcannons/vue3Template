<!-- 默认布局：带 Header / Footer 的通用页面 -->
<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <HeaderView />
    <main class="flex-1">
      <RouterView />
    </main>
    <FooterView />
  </div>
</template>

<script setup>
import HeaderView from '@/components/HeaderView.vue'
import FooterView from '@/components/FooterView.vue'
</script>
