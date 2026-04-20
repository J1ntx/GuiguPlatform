<template>
  <div>
    <el-card>
      <el-table border style="margin: 10px 0px" :data="skuArr">
        <el-table-column
          label="序号"
          type="index"
          align="center"
          width="80px"
        ></el-table-column>
        <el-table-column
          label="名称"
          show-overflow-tooltip
          width="150px"
          prop="skuName"
        ></el-table-column>
        <el-table-column
          label="描述"
          show-overflow-tooltip
          width="150px"
          prop="skuDesc"
        ></el-table-column>
        <el-table-column label="图片" width="150px">
          <template #="{ row, $index }">
            <img
              :src="row.skuDefaultImg"
              alt=""
              style="width: 100px; height: 100px"
            />
          </template>
        </el-table-column>
        <el-table-column
          label="重量"
          width="150px"
          prop="weight"
        ></el-table-column>
        <el-table-column
          label="价格"
          width="150px"
          prop="price"
        ></el-table-column>
        <el-table-column label="操作" width="250px" fixed="right">
          <template #="{ row, $index }">
            <el-button type="primary" size="default" icon="Top"></el-button>
            <el-button type="primary" size="default" icon="Edit"></el-button>
            <el-button
              type="primary"
              size="default"
              icon="InfoFilled"
            ></el-button>
            <el-button type="primary" size="default" icon="Delete"></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @current-change="getHasSku"
        @size-change="handler"
        v-model:current-page="pageNo"
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 20, 30, 40]"
        :background="true"
        layout="prev, pager, next, jumper, ->, sizes, total "
        :total="total"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
// 引入请求
import { reqSkuList } from '@/api/product/sku/index'
import type { SkuResponseData, SkuData } from '@/api/product/sku/type'
// 分页器当前页码
let pageNo = ref<number>(1)
// 每一页展示几条数据
let pageSize = ref<number>(5)
let total = ref<number>(0)
let skuArr = ref<SkuData[]>([])
// 组件挂载完毕
onMounted(() => {
  getHasSku()
})
const getHasSku = async (paper = 1) => {
  pageNo.value = paper
  let result: SkuResponseData = await reqSkuList(pageNo.value, pageSize.value)
  if (result.code === 200) {
    total.value = result.data.total
    skuArr.value = result.data.records
  }
}
// 分页器下拉菜单发生变化触发
const handler = () => {
  getHasSku()
}
</script>

<style scoped></style>
