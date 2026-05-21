# 商城后台管理系统面试复习图谱

> 目标：把 `mall-admin-core` 项目里的功能和常见前端八股文对应起来。复习时不要孤立背概念，要结合项目文件讲清楚“为什么用、怎么用、解决了什么问题”。

## 一、项目模块对应八股文

### 1. 项目初始化与 Vite

对应内容：

- `package.json`
- `vite.config.js`
- `src/main.js`

常见问题：

- Vite 为什么启动快？
- Vite 和 Webpack 有什么区别？
- 什么是 ES Module？
- `dependencies` 和 `devDependencies` 区别是什么？
- `npm run dev` 做了什么？

项目里怎么讲：

- 本项目使用 Vite 创建 Vue3 应用，开发阶段基于原生 ESM 提供快速冷启动。
- `main.js` 负责创建 Vue 应用，并挂载 Pinia、Router、Element Plus 等插件。

必须掌握：

- Vite 基本原理
- Vue 应用挂载流程
- 插件注册顺序

### 2. Vue3 Composition API

对应内容：

- `src/views/category/index.vue`
- `src/views/product/index.vue`
- `src/views/user/index.vue`
- `src/views/role/index.vue`

常见问题：

- `ref` 和 `reactive` 的区别？
- `computed` 和 `watch` 的区别？
- `onMounted` 什么时候执行？
- `script setup` 有什么优势？
- Vue3 响应式原理是什么？

项目里怎么讲：

- 列表数据、loading、弹窗显示状态适合用 `ref`。
- 查询参数和表单对象适合用 `reactive`。
- 页面初始化时通过 `onMounted` 调用列表接口。

必须掌握：

- `ref`
- `reactive`
- `onMounted`
- 表单和列表状态管理

### 3. Vue Router

对应内容：

- `src/router/index.js`
- `src/layout/index.vue`
- `src/layout/components/AppMain.vue`
- `src/layout/components/Sidebar.vue`

常见问题：

- 前端路由原理是什么？
- hash 模式和 history 模式区别？
- 路由守卫有哪些？
- `router-view` 的作用是什么？
- 嵌套路由怎么实现？

项目里怎么讲：

- 项目使用 Layout 作为一级路由容器，后台页面作为 children 渲染到 `router-view`。
- 登录页和后台页分开，后台页通过 Layout 统一承载侧边栏和头部。
- 路由守卫用于判断 token，未登录时跳转登录页。

必须掌握：

- 嵌套路由
- 路由守卫
- 登录跳转逻辑
- 菜单路径和路由路径的关系

### 4. Pinia 状态管理

对应内容：

- `src/store/index.js`
- `src/store/modules/user.js`
- `src/store/modules/app.js`

常见问题：

- 为什么需要状态管理？
- Pinia 和 Vuex 有什么区别？
- Pinia 的 state、getter、action 分别是什么？
- 刷新后 Pinia 状态为什么会丢？
- token 为什么不能只存在 Pinia？

项目里怎么讲：

- `userStore` 管理 token 和用户信息。
- `appStore` 管理侧边栏折叠状态。
- token 同时存入 localStorage，避免刷新后登录态丢失。

必须掌握：

- Pinia 基本使用
- store 拆分
- 登录态持久化
- 刷新状态恢复

### 5. Axios 请求封装

对应内容：

- `src/utils/request.js`
- `src/api/auth.js`
- `src/api/category.js`
- `src/api/product.js`
- `src/api/order.js`
- `src/api/user.js`

常见问题：

- 为什么要封装 Axios？
- 请求拦截器做什么？
- 响应拦截器做什么？
- token 怎么自动携带？
- 401 怎么处理？
- 前端怎么统一处理错误？

项目里怎么讲：

- `request.js` 统一配置 `baseURL`、超时时间、请求拦截器和响应拦截器。
- 请求拦截器从本地读取 token，自动放入 Authorization 请求头。
- 响应拦截器统一处理业务状态码，遇到 401 清除登录态并跳回登录页。
- 页面不直接写 Axios，而是通过 `api` 层调用接口。

必须掌握：

- Axios 实例
- 请求/响应拦截器
- token 注入
- 接口分层
- 统一错误处理

### 6. 登录鉴权

对应内容：

- `src/views/login/index.vue`
- `src/store/modules/user.js`
- `src/utils/storage.js`
- `src/router/index.js`

常见问题：

- token 登录流程是什么？
- token 存在哪里？
- localStorage 和 sessionStorage 区别？
- 登录过期怎么处理？
- 前端路由守卫能不能代替后端权限校验？

项目里怎么讲：

- 登录页调用 `userStore.loginAction`。
- store 调用登录接口拿到 token，并保存到 localStorage。
- 后续请求通过请求拦截器自动携带 token。
- 路由守卫根据 token 判断是否允许进入后台页面。

必须掌握：

- 登录流程
- token 持久化
- 请求携带 token
- 路由守卫鉴权
- 前端权限和后端权限边界

### 7. CRUD 页面模式

对应内容：

- `src/views/category/index.vue`
- `src/views/product/index.vue`
- `src/views/user/index.vue`
- `src/views/role/index.vue`

常见问题：

- 一个后台 CRUD 页面怎么组织？
- 查询表单怎么和列表联动？
- 新增和编辑为什么可以复用同一个弹窗？
- 表格分页怎么做？
- loading 状态为什么需要？

项目里怎么讲：

- 页面分为查询区、按钮区、表格区、分页区、弹窗表单区。
- 查询参数统一放在 `queryParams`。
- 列表数据放在 `tableData`。
- 新增和编辑复用 `formData` 和 `dialogVisible`。
- 提交时根据是否存在 `id` 判断新增还是编辑。

必须掌握：

- 查询参数
- 表格数据
- 分页状态
- 弹窗表单
- 表单校验
- 新增/编辑复用逻辑

### 8. Element Plus

对应内容：

- 登录页
- 分类、商品、订单、用户、角色页面

常见问题：

- 表单校验怎么做？
- `v-model` 在组件中怎么工作？
- `el-table` 插槽怎么使用？
- `el-dialog` 怎么控制显示隐藏？
- `el-pagination` 怎么和列表请求联动？

项目里怎么讲：

- 使用 Element Plus 快速构建后台页面，包括表单、表格、弹窗、分页、消息提示和确认框。
- 表格中的状态、操作按钮通过插槽自定义。
- 表单通过 `rules` 和 `formRef.validate` 做校验。

必须掌握：

- `el-form`
- `el-table`
- `el-dialog`
- `el-pagination`
- 插槽
- 表单校验

### 9. 动态菜单与权限

对应内容：

- `src/api/menu.js`
- `src/views/role/index.vue`
- `src/layout/components/Sidebar.vue`

常见问题：

- 菜单权限怎么设计？
- 角色和菜单是什么关系？
- 动态菜单和动态路由有什么区别？
- 前端按钮权限怎么做？
- 前端权限安全吗？

项目里怎么讲：

- 菜单是一棵树。
- 角色对应一组菜单 id。
- 根据当前用户角色过滤完整菜单树，得到侧边栏要展示的菜单。
- 当前项目实现的是前端动态菜单雏形，真实项目还需要后端接口和服务端权限校验。

必须掌握：

- 菜单树
- 角色菜单映射
- 菜单过滤
- 前端权限边界
- 动态菜单和动态路由区别

### 10. ECharts 数据可视化

对应内容：

- `src/views/statistics/index.vue`
- `src/api/dashboard.js`

常见问题：

- ECharts 怎么初始化？
- `setOption` 做什么？
- 图表为什么要在 DOM 渲染后初始化？
- 窗口变化时图表怎么自适应？
- 组件卸载时为什么要销毁图表实例？

项目里怎么讲：

- 统计页通过 `echarts.init` 初始化折线图和环形图。
- 订单趋势用折线图展示，订单状态用环形图展示。
- 监听窗口 resize 调用图表实例的 `resize`。
- 组件卸载时调用 `dispose` 避免资源泄漏。

必须掌握：

- `echarts.init`
- `setOption`
- `resize`
- `dispose`
- 图表数据结构

### 11. Mockoon 与接口联调

对应内容：

- Mockoon 本地环境
- `.env.development`
- `src/utils/request.js`
- `src/api/auth.js`

常见问题：

- 没有后端时怎么做联调？
- Mockoon 和前端本地 mock 有什么区别？
- `.env.development` 的作用是什么？
- 本地 mock 服务和前端开发服务端口为什么不同？

项目里怎么讲：

- 使用 Mockoon 在本地启动 mock HTTP 服务，模拟真实后端接口。
- 前端通过 Axios 请求 `http://localhost:8080`，完成登录和列表接口联调。
- 相比直接写前端数组，Mockoon 更接近真实 HTTP 联调流程。

必须掌握：

- mock 服务
- HTTP 接口联调
- 环境变量
- 前端服务和接口服务分离

### 12. Git 与 README

对应内容：

- Git 提交记录
- `README.md`
- `docs` 目录

常见问题：

- Git 常用命令有哪些？
- 为什么要分阶段提交？
- README 应该写什么？
- 简历项目为什么要有仓库链接？

项目里怎么讲：

- 每个阶段完成后提交一次，保留清晰开发记录。
- README 说明项目功能、技术栈、运行方式和项目亮点。
- 面试时可以结合提交记录和 README 讲项目演进。

必须掌握：

- `git init`
- `git add`
- `git commit`
- `git remote`
- `git push`
- README 结构

## 二、两个项目做完后必须复习的知识

### Vue 基础

- `ref` / `reactive`
- `computed` / `watch`
- 生命周期
- 组件通信
- 插槽
- `v-model`
- `script setup`

### 路由

- 路由配置
- 嵌套路由
- 路由守卫
- 动态路由基础
- 菜单和路由关系

### 状态管理

- Pinia 基本用法
- store 拆分
- action
- 本地持久化
- 刷新后状态恢复

### 网络请求

- Axios 封装
- 请求拦截器
- 响应拦截器
- token 携带
- 错误统一处理
- mock 服务联调

### 权限

- token 鉴权流程
- 路由守卫
- 角色菜单关系
- 动态菜单
- 按钮权限思路
- 前端权限和后端权限边界

### 后台页面能力

- 查询表单
- 表格
- 分页
- 弹窗表单
- 表单校验
- CRUD 数据流

### 协作看板项目相关

- SortableJS 拖拽
- 拖拽后同步数据
- 任务状态流转
- localStorage 持久化
- 搜索筛选
- 统计计算
- 组件拆分

### 工程与展示

- Vite
- npm scripts
- Git
- README
- 项目部署基础
- 项目讲解能力

## 三、时间紧版本复习安排

### 3 天冲刺版

适合：项目已经基本完成，准备尽快投简历或面试。

#### 第 1 天：Vue + 路由 + Pinia

上午：

- `ref` / `reactive`
- `computed`
- `onMounted`
- `script setup`

下午：

- Vue Router
- 嵌套路由
- 路由守卫
- Layout + `router-view`

晚上：

- Pinia
- token 和用户信息存储
- FlowBoard 的 taskStore

产出：

- 能讲清楚一个 CRUD 页的数据流
- 能讲清楚 FlowBoard 的任务 store

#### 第 2 天：请求 + 登录 + 权限 + CRUD

上午：

- Axios 封装
- 请求拦截器
- 响应拦截器
- Mockoon 联调

下午：

- 登录流程
- token 流转
- 路由守卫
- 401 处理

晚上：

- CRUD 页面套路
- 动态菜单
- 角色菜单关系

产出：

- 能讲清楚登录链路
- 能讲清楚 request.js
- 能讲清楚动态菜单

#### 第 3 天：ECharts + 拖拽 + 项目表达

上午：

- ECharts 初始化
- `setOption`
- `resize`
- `dispose`

下午：

- SortableJS
- 拖拽更新 `status`
- 拖拽更新 `sort`
- localStorage 持久化

晚上：

- README
- 简历描述
- 项目亮点
- 面试讲解稿

产出：

- 能讲清楚两个项目的核心亮点
- 能回答“你这个项目难点是什么”

### 5 天稳妥版

适合：还有一点时间，想讲得更稳。

#### 第 1 天：Vue3 基础

- Composition API
- 响应式
- 生命周期
- 组件通信
- 插槽
- 表单绑定

#### 第 2 天：后台项目核心

- 路由
- Layout
- Pinia
- CRUD 页面结构
- Element Plus 表单表格

#### 第 3 天：请求与权限

- Axios 封装
- 登录链路
- token
- Mockoon
- 动态菜单
- 前端权限边界

#### 第 4 天：FlowBoard 核心

- 任务数据结构
- Pinia taskStore
- localStorage
- SortableJS
- 搜索筛选
- 统计计算

#### 第 5 天：项目表达

- README
- Git
- 简历项目描述
- 项目讲解
- 常见追问

## 四、最少必须会讲的 10 个问题

1. 你的后台项目整体结构是什么？
2. 登录流程是怎么走的？
3. 为什么要封装 Axios？
4. token 是怎么保存和携带的？
5. 一个 CRUD 页面怎么组织？
6. 动态菜单是怎么实现的？
7. Mockoon 在项目里起什么作用？
8. FlowBoard 的任务数据结构怎么设计？
9. 拖拽任务后数据怎么同步？
10. 两个项目的区别和各自亮点是什么？

## 五、复习优先级

如果时间特别紧，优先级如下：

1. 登录 + token + request.js
2. CRUD 页面数据流
3. Pinia 状态管理
4. 动态菜单
5. FlowBoard 拖拽逻辑
6. localStorage 持久化
7. ECharts 基础
8. Git + README + 项目讲解

