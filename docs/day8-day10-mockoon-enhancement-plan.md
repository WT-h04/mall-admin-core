# 商城后台增强版 3 天计划

> 目标：在现有 `mall-admin-core` 基础上，用 Mockoon 补出伪真实后端联调流程，再加入动态菜单和 ECharts 图表，让项目从“前端练习版”升级成“简历可写版”。

## 总体目标

做完这 3 天后，项目应该具备：

- 统一 Axios 请求层
- Mockoon 本地接口服务
- 登录接口和用户信息接口
- token 存储与请求自动携带
- 分类、商品、订单、用户列表的接口式数据来源
- 根据角色动态渲染左侧菜单
- 统计看板使用 ECharts 展示图表

这个阶段不追求完整真实后端，不做所有 CRUD 的真实接口化。重点是用最少时间补出工程化、联调、权限和可视化亮点。

## 第 1 天：Mockoon + 请求层 + 登录链路

### 目标

把原来的本地假登录，升级成“前端通过 HTTP 调用 Mockoon 登录接口”的模式。

### 1. Mockoon 环境准备

安装并打开 Mockoon 后，新建本地环境文件：

```text
mall-admin-core-mock.json
```

环境端口设置为：

```text
8080
```

启动后服务地址应该是：

```text
http://localhost:8080
```

### 2. 创建登录接口

接口：

```text
POST /login
```

返回：

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "token": "mock-admin-token"
  }
}
```

### 3. 创建用户信息接口

接口：

```text
GET /getInfo
```

返回：

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "name": "admin",
    "role": "admin"
  }
}
```

浏览器访问下面地址验证：

```text
http://localhost:8080/getInfo
```

能看到 JSON 就说明 Mockoon 准备好了。

### 4. 新建环境变量

文件：

```text
.env.development
```

内容：

```env
VITE_APP_BASE_API=http://localhost:8080
```

### 5. 新建请求封装

文件：

```text
src/utils/request.js
```

作用：

- 创建 Axios 实例
- 统一接口前缀
- 请求时自动带 token
- 响应时统一处理错误
- 401 时清除登录状态并跳回登录页

### 6. 新建登录接口文件

文件：

```text
src/api/auth.js
```

包含：

- `login`
- `getUserInfo`

页面和 store 不直接写 Axios，而是统一通过 `api/auth.js` 调接口。

### 7. 改造用户 Store

文件：

```text
src/store/modules/user.js
```

登录链路：

```text
登录页 -> userStore.loginAction -> api/auth.login -> request.js -> Mockoon /login
```

成功后：

```text
保存 token -> 调 getInfo -> 保存用户信息 -> 跳转首页
```

### 8. 改造登录页

文件：

```text
src/views/login/index.vue
```

登录页只负责：

- 收集用户名和密码
- 调用 `userStore.loginAction`
- 登录成功后跳转 `/dashboard`

### 第 1 天验收

检查：

- Mockoon 正常运行在 `http://localhost:8080`
- `/getInfo` 能在浏览器看到 JSON
- 前端点击登录后能进入首页
- localStorage 里有 token 和用户信息
- Network 面板能看到 `/login` 和 `/getInfo` 请求

### 第 1 天必须理解

- `request.js` 为什么要统一封装
- token 是怎么从登录接口流转到请求头里的
- 为什么是 `view -> store -> api -> request` 这条链路

## 第 2 天：核心列表接口化

### 目标

把分类、商品、订单、用户这 4 个模块的“列表数据”改成接口式来源。

这一天先不追求新增、编辑、删除都走 Mockoon。为了节省时间，只做列表接口化，页面层尽量不动。

### 1. 统一列表返回格式

Mockoon 列表接口统一返回：

```json
{
  "code": 200,
  "msg": "success",
  "rows": [],
  "total": 0
}
```

这样可以适配页面里已有的代码：

```js
tableData.value = res.rows
total.value = res.total
```

### 2. 创建分类列表接口

接口：

```text
GET /category/list
```

返回字段：

- `id`
- `name`
- `code`
- `sort`
- `status`
- `remark`
- `createTime`

### 3. 创建商品列表接口

接口：

```text
GET /product/list
```

返回字段：

- `id`
- `name`
- `categoryId`
- `categoryName`
- `image`
- `price`
- `originPrice`
- `stock`
- `status`
- `description`
- `createTime`

### 4. 创建订单列表接口

接口：

```text
GET /order/list
```

返回字段：

- `id`
- `orderNo`
- `userName`
- `phone`
- `totalAmount`
- `payStatus`
- `orderStatus`
- `createTime`
- `address`
- `remark`
- `items`

### 5. 创建用户列表接口

接口：

```text
GET /user/list
```

返回字段：

- `id`
- `username`
- `nickname`
- `phone`
- `email`
- `role`
- `status`
- `createTime`

### 6. 改造 API 文件

需要改：

```text
src/api/category.js
src/api/product.js
src/api/order.js
src/api/user.js
```

推荐保留原来的本地 mock 逻辑，同时给列表方法加接口切换能力：

```js
import request from '../utils/request'

const useMockCrud = true

export async function getCategoryList(params = {}) {
  if (!useMockCrud) {
    return request({
      url: '/category/list',
      method: 'get',
      params
    })
  }

  // 原来的本地 mock 逻辑
}
```

如果要测试 Mockoon 列表接口，把 `useMockCrud` 改成：

```js
const useMockCrud = false
```

### 第 2 天验收

检查：

- `/category` 能显示列表
- `/product` 能显示列表
- `/order` 能显示列表
- `/user` 能显示列表
- 列表页面不报错
- Network 面板能看到对应列表请求

### 第 2 天必须理解

- 为什么只改 `api/*.js`，页面可以少动
- 为什么列表接口先做最划算
- 为什么新增、编辑、删除可以暂时保留本地 mock

## 第 3 天：动态菜单 + ECharts 图表

### 目标

补出两个简历亮点：

- 根据角色动态渲染左侧菜单
- 统计看板使用 ECharts 展示趋势图和状态分布图

### 1. 安装 ECharts

```bash
npm install echarts
```

### 2. 改造菜单 API

文件：

```text
src/api/menu.js
```

需要支持：

- 完整菜单树 `fullMenuTree`
- 角色和菜单 id 的映射 `roleMenuMap`
- 角色编码和角色 id 的映射 `roleCodeMap`
- 根据角色过滤菜单树的方法 `getMenusByRoleCode`

核心思路：

```text
用户角色 -> 菜单 id 列表 -> 过滤完整菜单树 -> 侧边栏渲染
```

### 3. 改造侧边栏

文件：

```text
src/layout/components/Sidebar.vue
```

原来侧边栏是写死菜单。改造后：

- 读取当前用户角色
- 调用 `getMenusByRoleCode`
- 用返回的菜单树渲染 `el-menu`

### 4. 改造统计页

文件：

```text
src/views/statistics/index.vue
```

使用 ECharts 绘制：

- 近 7 天订单趋势折线图
- 订单状态分布环形图

关键点：

- `echarts.init(dom)` 初始化图表
- `setOption` 设置图表配置
- `resize` 处理窗口变化
- `dispose` 组件卸载时销毁实例

### 5. 检查统计数据 API

文件：

```text
src/api/dashboard.js
```

至少需要返回：

- `cardData`
- `trendData`
- `orderSummary`

### 第 3 天验收

检查：

- 登录后侧边栏能正常显示
- 不同角色能对应不同菜单
- `/statistics` 能显示真实图表
- 图表窗口缩放后能自适应
- 项目整体比普通 CRUD 后台更有展示感

### 第 3 天必须理解

- 菜单树和角色菜单 id 的关系
- 动态菜单不是动态路由的全部，但已经是权限系统的核心雏形
- ECharts 的核心是 DOM 容器和 option 配置

## 最终简历表达

完成这 3 天后，简历可以写：

- 基于 Vue3、Element Plus、Pinia、Vue Router 搭建商城后台管理系统，实现分类、商品、订单、用户、角色等模块
- 封装 Axios 请求层，统一处理接口前缀、token 注入、错误提示和 401 登录失效
- 使用 Mockoon 搭建本地 mock 服务，完成登录、用户信息和核心列表接口的 HTTP 联调
- 实现基于角色的动态菜单渲染，完成角色与菜单权限关系的前端表达
- 接入 ECharts 实现订单趋势和订单状态统计图表，增强后台数据展示能力

## 推荐完成顺序

如果时间很紧，优先级是：

1. 第 1 天必须完成：请求层和登录链路最重要。
2. 第 2 天至少完成分类和商品列表接口化。
3. 第 3 天优先完成 ECharts，再做动态菜单。

如果只能做一半，优先保证：

- `request.js`
- `auth.js`
- `user store`
- Mockoon `/login`、`/getInfo`
- `statistics` ECharts 图表

