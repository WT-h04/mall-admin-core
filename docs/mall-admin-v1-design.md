# mall-admin-core 第一版设计方案

## 1. 方案目标

这份方案用于指导 `mall-admin-core` 的第一版开发。目标不是一次做成完整商城后台，而是先完成一个可以跑通核心流程的 MVP。

第一版重点解决 3 件事：

1. 搭出标准后台项目骨架
2. 完成 3 到 4 个核心业务页面
3. 让页面、路由、表格、弹窗、表单、状态流都真正串起来

结论先定下：

- 先完成第一版
- 后续功能在第一版稳定后再逐步补充
- 不追求一开始就做用户、权限、仓库、优惠券、分销这些扩展模块

---

## 2. 第一版范围

### 2.1 保留模块

结合商城后台的核心场景，以及参考图片中的后台布局风格，第一版保留以下页面：

- 登录页
- 后台首页 / 数据看板
- 商品分类管理
- 商品管理
- 订单管理
- 404 页面

### 2.2 暂不进入第一版的模块

参考图片中的一些模块可以作为第二阶段扩展，但第一版先不做：

- 用户管理
- 权限管理
- 评论 / 评价管理
- 仓库管理
- 系统设置
- 公告消息
- 优惠券
- 分销模块

这些模块会把项目带入权限、角色、复杂状态流转、更多接口设计，不适合在第一版同时展开。

---

## 3. 产品定位

### 3.1 第一版产品目标

第一版做成一个“可演示、可继续扩展”的商城后台壳子：

- 能登录进入后台
- 左侧菜单可切换页面
- 首页能展示核心统计数据
- 商品分类可进行标准 CRUD
- 商品可进行标准 CRUD
- 订单可查看列表、状态和详情

### 3.2 第一版不追求

- 真正完整的权限系统
- 动态菜单
- 复杂联表和真实后端联调
- 复杂商品规格 SKU 体系
- 多仓库库存模型

---

## 4. 页面结构设计

### 4.1 页面清单

```text
/login
/dashboard
/category
/product
/order
/404
```

### 4.2 页面职责

#### 1. 登录页

作用：

- 作为后台系统入口
- 完成本地登录态写入
- 登录成功后跳转到 `/dashboard`

页面元素建议：

- Logo / 项目名
- 用户名输入框
- 密码输入框
- 登录按钮
- 记住登录状态复选框

第一版处理方式：

- 不接真实鉴权
- 使用 mock 登录或前端写死账号
- 登录成功后将 `token` 和用户信息存到 `localStorage`

#### 2. 后台首页 / 数据看板

作用：

- 展示后台概览信息
- 模拟图片中的“卡片 + 统计区块 + 图表区块”布局

建议展示内容：

- 今日订单数
- 今日销售额
- 商品总数
- 待发货订单数
- 近 7 日订单趋势图
- 订单状态分布

第一版数据来源：

- 本地 mock 数据
- 或单独的 `dashboard.js` 接口文件统一返回

#### 3. 商品分类管理

作用：

- 练习后台里最标准的 CRUD 页面
- 作为项目中第一个完整业务模块

页面内容建议：

- 查询栏：分类名称、状态
- 表格字段：分类名称、排序、状态、创建时间、操作
- 操作按钮：新增、编辑、删除、启用/停用
- 分页
- 新增/编辑弹窗

表单字段建议：

- 分类名称
- 分类编码
- 排序值
- 状态
- 分类描述

#### 4. 商品管理

作用：

- 作为第一版的核心业务页面
- 在分类管理基础上增加更多字段和表单复杂度

页面内容建议：

- 查询栏：商品名称、分类、状态
- 表格字段：商品封面、商品名称、分类、价格、库存、状态、创建时间、操作
- 操作按钮：新增、编辑、删除、上架/下架
- 分页
- 新增/编辑弹窗

表单字段建议：

- 商品名称
- 商品分类
- 商品主图
- 销售价
- 原价
- 库存
- 状态
- 商品简介

第一版简化说明：

- 不做复杂 SKU
- 不做多图拖拽
- 不做富文本详情
- 主图可以先用图片地址输入框或单图上传占位

#### 5. 订单管理

作用：

- 练习列表型业务页面
- 训练状态展示、筛选、详情查看

页面内容建议：

- 查询栏：订单号、用户名称、订单状态、日期范围
- 表格字段：订单号、用户、订单金额、支付状态、订单状态、下单时间、操作
- 操作按钮：查看详情
- 详情可以用抽屉或对话框展示

详情区建议展示：

- 订单基础信息
- 收货信息
- 商品清单
- 金额汇总
- 订单状态流转信息

第一版简化说明：

- 不做退款流程
- 不做物流轨迹
- 不做售后
- 不做复杂订单拆单

#### 6. 404 页面

作用：

- 兜底错误路由
- 保证路由结构完整

---

## 5. 后台布局设计

参考图片中的后台结构，第一版采用经典后台三段式布局：

- 左侧菜单
- 顶部栏
- 主内容区

### 5.1 左侧菜单

建议菜单结构：

```text
首页
商品分类
商品管理
订单管理
```

设计原则：

- 第一版先做一级菜单
- 不急着做多级折叠菜单
- 图标可以使用 Element Plus Icons

### 5.2 顶部栏

建议包含：

- 折叠菜单按钮
- 面包屑
- 当前用户信息
- 退出登录按钮

### 5.3 主内容区

建议包含：

- 页面标题
- 搜索区域
- 操作按钮区域
- 表格区域
- 分页区域

---

## 6. 路由设计

### 6.1 路由结构

```text
/login
/
  ├─ /dashboard
  ├─ /category
  ├─ /product
  ├─ /order
  └─ /404
/:pathMatch(.*)*
```

### 6.2 路由表建议

| path | name | component | 说明 |
| --- | --- | --- | --- |
| `/login` | `Login` | `views/login/index.vue` | 登录页 |
| `/` | `Root` | `layout/index.vue` | 后台主布局 |
| `/dashboard` | `Dashboard` | `views/dashboard/index.vue` | 数据看板 |
| `/category` | `Category` | `views/category/index.vue` | 商品分类管理 |
| `/product` | `Product` | `views/product/index.vue` | 商品管理 |
| `/order` | `Order` | `views/order/index.vue` | 订单管理 |
| `/404` | `NotFound` | `views/error/404.vue` | 404 页面 |
| `/:pathMatch(.*)*` | `CatchAll` | redirect `/404` | 兜底路由 |

### 6.3 路由元信息建议

建议为业务路由统一使用 `meta`：

```js
meta: {
  title: '商品管理',
  icon: 'Goods',
  requiresAuth: true
}
```

用途：

- 左侧菜单渲染
- 面包屑标题
- 登录拦截判断

### 6.4 登录拦截建议

第一版只做简单前端路由守卫：

- 未登录时访问后台页面，跳转 `/login`
- 已登录时访问 `/login`，跳转 `/dashboard`

登录判断依据：

- `localStorage` 中是否存在 `token`

---

## 7. 目录结构设计

推荐目录如下：

```text
src
├─ api
│  ├─ auth.js
│  ├─ category.js
│  ├─ product.js
│  ├─ order.js
│  └─ dashboard.js
├─ assets
├─ components
│  ├─ AppCard
│  ├─ AppDialog
│  ├─ AppTable
│  └─ PageHeader
├─ layout
│  ├─ components
│  │  ├─ Sidebar.vue
│  │  ├─ HeaderBar.vue
│  │  └─ AppMain.vue
│  └─ index.vue
├─ router
│  └─ index.js
├─ store
│  └─ modules
│     ├─ app.js
│     └─ user.js
├─ utils
│  ├─ request.js
│  ├─ storage.js
│  └─ mock.js
├─ views
│  ├─ login
│  │  └─ index.vue
│  ├─ dashboard
│  │  └─ index.vue
│  ├─ category
│  │  └─ index.vue
│  ├─ product
│  │  └─ index.vue
│  ├─ order
│  │  └─ index.vue
│  └─ error
│     └─ 404.vue
├─ App.vue
└─ main.js
```

### 7.1 目录职责

- `api`：按业务模块拆接口
- `components`：沉淀通用页面组件
- `layout`：后台壳子
- `router`：静态路由和守卫
- `store`：全局状态
- `utils`：请求、存储、mock 工具
- `views`：页面级组件

---

## 8. 状态管理设计

第一版 Pinia 只建议拆两个 store：

### 8.1 `user` 模块

负责：

- token
- 用户名
- 登录
- 退出登录

建议状态：

```js
{
  token: '',
  userInfo: {
    name: 'admin'
  }
}
```

### 8.2 `app` 模块

负责：

- 侧边栏折叠状态
- 当前系统标题

建议状态：

```js
{
  sidebarCollapsed: false,
  appTitle: 'Mall Admin Core'
}
```

---

## 9. 接口设计建议

第一版接口分两层理解：

### 9.1 页面层

页面只关心：

- 调哪个接口
- 拿到什么数据
- 怎么刷新表格和表单

### 9.2 `api` 层

每个业务文件只负责导出方法，例如：

- `login`
- `getCategoryList`
- `createCategory`
- `updateCategory`
- `deleteCategory`
- `getProductList`
- `getOrderList`

### 9.3 第一版接口数据来源

可选方案：

1. 前端本地 mock
2. 本地静态 JSON
3. 后续再接真实后端

建议当前采用：

- 先用 mock 数据把页面跑通
- API 调用形式保持真实项目风格
- 后续替换接口时不改页面结构

---

## 10. 各模块最小字段设计

### 10.1 分类

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | number | 分类 id |
| name | string | 分类名称 |
| code | string | 分类编码 |
| sort | number | 排序 |
| status | number | 状态，1 启用 0 停用 |
| remark | string | 备注 |
| createTime | string | 创建时间 |

### 10.2 商品

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | number | 商品 id |
| name | string | 商品名称 |
| categoryId | number | 分类 id |
| categoryName | string | 分类名称 |
| image | string | 商品封面 |
| price | number | 销售价 |
| originPrice | number | 原价 |
| stock | number | 库存 |
| status | number | 状态 |
| description | string | 简介 |
| createTime | string | 创建时间 |

### 10.3 订单

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | number | 订单 id |
| orderNo | string | 订单编号 |
| userName | string | 用户名 |
| totalAmount | number | 订单金额 |
| payStatus | number | 支付状态 |
| orderStatus | number | 订单状态 |
| createTime | string | 下单时间 |
| items | array | 商品列表 |
| receiverName | string | 收货人 |
| receiverPhone | string | 电话 |
| receiverAddress | string | 地址 |

---

## 11. 页面开发顺序

建议按下面顺序实现，不要乱跳：

1. 初始化项目入口
2. 接入 Router、Pinia、Element Plus
3. 完成登录页
4. 完成后台 Layout
5. 接通基础路由和菜单跳转
6. 实现分类管理
7. 实现商品管理
8. 实现订单管理
9. 实现首页看板
10. 抽公共组件并统一样式

原因：

- 分类页最适合先练 CRUD
- 商品页可以复用分类页的很多结构
- 订单页主要训练列表和详情
- 首页看板最后做更轻松

---

## 12. 第一版验收标准

满足以下条件即可认为第一版完成：

- 能从登录页进入后台
- 左侧菜单可正常切换
- 路由刷新不报错
- 每个业务页都有完整页面骨架
- 分类页可查询、新增、编辑、删除
- 商品页可查询、新增、编辑、删除、切换状态
- 订单页可筛选并查看详情
- 首页有卡片统计和基础图表
- 页面视觉风格统一

---

## 13. 第二阶段扩展建议

第一版稳定后，再按下面顺序补模块：

1. 用户管理
2. 权限管理
3. 评价管理
4. 优惠券
5. 仓库 / 库存模块
6. 系统设置

如果后续想更接近参考图片中的后台效果，可以在第二阶段加入：

- 多级菜单
- 更丰富的统计卡片
- 快捷入口区
- 用户列表模块
- 权限角色模块

---

## 14. 当前结论

`mall-admin-core` 第一版不要做太大，先做“小而完整”的后台 MVP。

推荐最终第一版菜单：

```text
首页
商品分类
商品管理
订单管理
```

基础页面：

```text
登录页
404 页面
```

这套方案足够你完成一次真正的从 0 到 1 搭建。等第一版做通，再继续往图片里的更完整后台去扩展，会顺很多。
