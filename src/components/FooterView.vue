<template>
  <footer class="border-t border-solid border-gray-200 bg-white py-24 text-center">
    <p class="text-13 text-gray-500">© {{ year }} Vue3 Template · Powered by Vue 3 + Vite</p>
    <p class="mt-6 text-12 text-gray-400">Element Plus · Pinia · UnoCSS · ECharts · Swiper</p>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
