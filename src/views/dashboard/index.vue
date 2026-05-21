<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>首页</h2>
        <p>查看商城后台整体运行概况。</p>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span>今日订单</span>
            <strong>28</strong>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span>商品总数</span>
            <strong>86</strong>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span>用户总数</span>
            <strong>1280</strong>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span>总销售额</span>
            <strong>158600</strong>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-card span {
  color: #6b7280;
}

.stat-card strong {
  font-size: 28px;
  color: #111827;
}
</style>
