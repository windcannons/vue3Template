# Vue3 项目模板

基于 Vue 3 + Vite 的中后台 / 移动端通用项目模板，内置路由、请求封装、状态持久化、UnoCSS、Element Plus 按需加载、ECharts、Swiper 与常用工具函数，可直接作为新项目起点。

## 技术栈

- Vue `3.5` + Vite `6.2`
- Vue Router `4`
- Pinia `3` + `pinia-plugin-persistedstate`
- Element Plus `2`（按需自动引入）
- UnoCSS `66`（`rem-to-px`，1rem = 1px）
- Axios + Less + ECharts + Swiper
- ESLint + Prettier + commitlint + husky + lint-staged

## 环境要求

- Node.js >= 20
- pnpm >= 10

## 快速开始

```bash
pnpm install
pnpm dev
```

构建与预览：

```bash
pnpm build
pnpm preview
```

代码检查与格式化：

```bash
pnpm lint
pnpm lint:fix
pnpm format
```

## 环境变量

复制 `.env.example` 为 `.env` 后按需修改：

| 变量                           | 说明                           |
| ------------------------------ | ------------------------------ |
| `VITE_API_BASE`                | axios baseURL，留空使用 `/api` |
| `VITE_API_TIMEOUT`             | 请求超时时间（毫秒）           |
| `VITE_PROXY_TARGET`            | 开发环境代理目标               |
| `VITE_API_SUCCESS_CODE`        | 后端成功码，兼容 `code: 0`     |
| `VITE_API_CODE_FIELD`          | 响应码字段名                   |
| `VITE_API_MESSAGE_FIELD`       | 响应消息字段名                 |
| `VITE_API_DATA_FIELD`          | 响应数据字段名                 |
| `VITE_TOKEN_COOKIE`            | token 的 Cookie 名称           |
| `VITE_LOGIN_PATH`              | 登录页路径，401 时跳转         |
| `VITE_AES_KEY` / `VITE_AES_IV` | AES 传输混淆参数，必须为 16 位 |

## 目录结构

```text
├── public
├── src
│   ├── api              # 请求封装与接口定义
│   ├── assets           # 静态资源与全局样式
│   ├── bus              # 全局事件总线
│   ├── components       # 公共组件
│   ├── layouts          # 布局组件
│   ├── plugins          # 全局插件与加载效果
│   ├── router           # 路由配置
│   ├── stores           # Pinia 状态
│   ├── utils            # 工具函数与自定义指令
│   └── views            # 页面
├── .env.example
├── index.html
├── package.json
├── uno.config.js
└── vite.config.js
```

## 已内置能力

- 路由按布局拆分，切换路由自动显示顶部加载进度
- Axios 请求封装：统一响应处理、token 携带、401 处理、AES 参数混淆
- Pinia 持久化，示例见 `src/stores`
- 全局事件总线 `src/bus`
- 防抖、手机号校验指令 `v-is-phone`
- Element Plus 按需自动引入，配置见 `vite.config.js`
- UnoCSS `rem-to-px` 布局方案
- ESLint / Prettier / commitlint / husky / lint-staged 已配置

## 组件库说明

当前决策：**保留 Element Plus，暂不迁移到 Ant Design Vue**。组件通过 `unplugin-vue-components` 的 `ElementPlusResolver` 按需引入，避免全量加载。

如果新项目要求使用 **Ant Design Vue**，需要：

1. 移除 `element-plus`、`@element-plus/icons-vue` 依赖
2. 安装 `ant-design-vue`、`@ant-design/icons-vue`
3. 将 `vite.config.js` 中的 `ElementPlusResolver` 替换为 `AntDesignVueResolver`
4. 替换页面中的 `el-*` 组件与 `ElMessage` 等调用
5. 调整全局样式与主题变量

## 从模板初始化

1. 修改 `package.json` 的 `name`
2. 按需调整 `.env` 接口地址、成功码、token 配置
3. 在 `src/router/index.js` 中替换示例页面路由
4. 删除不需要的示例页面与组件
5. 修改业务接口与 Pinia 状态
6. 按品牌需要调整 Element Plus 主题与全局样式
