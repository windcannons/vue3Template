<template>
  <el-config-provider :locale="zhCn">
    <div v-show="routeLoading" class="route-loading" />
    <RouterView />
  </el-config-provider>
</template>

<script setup>
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { routeLoading } from '@/plugins/loading'
</script>

<style>
/* 路由切换进度条 */
.route-loading {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #22c55e, #15803d);
  transform-origin: left;
  animation: route-loading 1s ease-in-out infinite;
}

@keyframes route-loading {
  0% {
    transform: scaleX(0);
  }

  50% {
    transform: scaleX(0.7);
  }

  100% {
    transform: scaleX(1);
  }
}
</style>
