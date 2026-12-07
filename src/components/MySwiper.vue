<!--MySwiper-->
<template>
  <div class="swiper mySwiper">
    <div class="swiper-wrapper">
      <div class="swiper-slide">Slide 1</div>
      <div class="swiper-slide">Slide 2</div>
      <div class="swiper-slide">Slide 3</div>
      <div class="swiper-slide">Slide 4</div>
      <div class="swiper-slide">Slide 5</div>
      <div class="swiper-slide">Slide 6</div>
      <div class="swiper-slide">Slide 7</div>
      <div class="swiper-slide">Slide 8</div>
      <div class="swiper-slide">Slide 9</div>
    </div>
    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
    <div class="pagination"></div>
  </div>
</template>

<script setup lang="ts">
// 轮播图
import { onBeforeUnmount, onMounted } from 'vue'
import Swiper from 'swiper'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

Swiper.use([Autoplay, Navigation, Pagination])

let swiper: Swiper | null = null

onMounted(() => {
  swiper = new Swiper('.mySwiper', {
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    autoplay: {
      delay: 1500,
      disableOnInteraction: false
    },
    pagination: {
      el: '.pagination',
      clickable: true
    }
  })
})

onBeforeUnmount(() => {
  // 卸载时销毁实例，释放事件与定时器
  swiper?.destroy(true, true)
  swiper = null
})
</script>

<style scoped lang="less">
.mySwiper {
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 220px;
  overflow: hidden;
  border-radius: 12px;

  :deep(.swiper-wrapper) {
    width: 100%;
  }

  :deep(.swiper-slide) {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    background: linear-gradient(135deg, #16a34a, #15803d);
  }

  :deep(.swiper-slide:nth-child(2)) {
    background: linear-gradient(135deg, #0d9488, #0f766e);
  }

  :deep(.swiper-slide:nth-child(3)) {
    background: linear-gradient(135deg, #0284c7, #0369a1);
  }

  :deep(.swiper-slide:nth-child(4)) {
    background: linear-gradient(135deg, #6366f1, #4338ca);
  }

  :deep(.swiper-slide:nth-child(5)) {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  }

  :deep(.swiper-slide:nth-child(6)) {
    background: linear-gradient(135deg, #d946ef, #a21caf);
  }

  :deep(.swiper-slide:nth-child(7)) {
    background: linear-gradient(135deg, #ec4899, #be185d);
  }

  :deep(.swiper-slide:nth-child(8)) {
    background: linear-gradient(135deg, #f97316, #c2410c);
  }

  :deep(.swiper-slide:nth-child(9)) {
    background: linear-gradient(135deg, #eab308, #a16207);
  }

  :deep(.swiper-button-prev),
  :deep(.swiper-button-next) {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.25);
    color: #fff;

    &::after {
      font-size: 13px;
      font-weight: 700;
    }
  }

  :deep(.swiper-pagination-bullet) {
    background: #fff;
    opacity: 0.55;
  }

  :deep(.swiper-pagination-bullet-active) {
    width: 16px;
    border-radius: 999px;
    opacity: 1;
  }
}
</style>
