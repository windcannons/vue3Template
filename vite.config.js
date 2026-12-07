import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import ViteVueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      UnoCSS(),
      //自动引入方法
      AutoImport({
        imports: ['vue', 'vue-router'],
        dts: './src/auto-imports.d.ts' // 自动生成声明文件（可选）
      }),
      // 自动引入 Vue 组件
      Components({
        dirs: ['src/components'], // 指定组件目录
        dts: './src/components.d.ts', // 自动生成声明文件（可选）
        deep: true, // 递归扫描子目录
        extensions: ['vue'], // 支持的文件扩展名
        resolvers: [
          // Element Plus 组件按需引入（含样式）
          ElementPlusResolver()
        ]
      }),

      ViteVueDevTools({
        open: true,
        devtoolsUrl: '',
        launchEditor: 'webstorm'
      })
    ],
    build: {
      minify: 'terser',
      terserOptions: {
        // 配置打包完取消打印和debugger
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      }
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      host: '0.0.0.0',
      port: 5174,
      open: true,
      proxy: {
        // 代理目标通过 .env 的 VITE_PROXY_TARGET 配置，避免写死内网地址
        '/api': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:3000',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '') // /api 前缀替换为空
        }
      }
    }
  }
})
