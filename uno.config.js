import { defineConfig, presetAttributify, presetUno } from 'unocss'
import presetRemToPx from '@unocss/preset-rem-to-px'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetRemToPx({
      baseFontSize: 4
    })
  ],
  theme: {
    // 主色与 Nuxt3 模板保持一致
    colors: {
      primary: {
        DEFAULT: '#16a34a',
        50: '#f0fdf4',
        100: '#dcfce7',
        500: '#22c55e',
        600: '#16a34a',
        700: '#15803d',
        800: '#166534'
      }
    },
    // 媒体查询
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px'
    }
  },
  shortcuts: {
    // 页面容器：最大 1280，移动端留出边距
    'app-container': 'mx-auto w-full max-w-1280 px-16 sm:px-24',
    // 通用卡片
    'app-card': 'rounded-16 border border-solid border-gray-200 bg-white shadow-sm',
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'text-muted': 'text-gray-500',
    // 小标签 / 技术栈标签
    tag: 'inline-block rounded-full bg-primary-50 px-10 py-2 text-12 font-medium text-primary-700',
    'tech-chip': 'rounded-md bg-gray-100 px-14 py-6 text-13 font-medium text-gray-700'
  }
})
