<template>
  <div>
    <el-card>
      <el-table border style="margin: 10px 0px" :data="skuArr">
        <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
        <el-table-column label="名称" show-overflow-tooltip width="150px" prop="skuName"></el-table-column>
        <el-table-column label="描述" show-overflow-tooltip prop="skuDesc"></el-table-column>
        <el-table-column label="图片" width="150px">
          <template #="{ row}">
            <img :src="row.skuDefaultImg" alt="" style="width: 100px; height: 100px" />
          </template>
        </el-table-column>
        <el-table-column label="重量" width="150px" prop="weight"></el-table-column>
        <el-table-column label="价格" width="150px" prop="price"></el-table-column>
        <el-table-column label="操作" width="250px" fixed="right">
          <template #="{ row}">
            <el-button type="primary" size="default" :icon="row.isSale === 1 ? 'Bottom' : 'Top'"
              @click="updateSale(row)"></el-button>
            <el-button type="primary" size="default" icon="Edit" @click="updateSku"></el-button>
            <el-button type="primary" size="default" icon="InfoFilled" @click="findSku(row)"></el-button>
            <el-popconfirm :title="`你确定要删除${row.skuName}吗?`" width="200px" @confirm="removeSku(row.id)">
              <template #reference>
                <el-button type="primary" size="default" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination @current-change="getHasSku" @size-change="handler" v-model:current-page="pageNo"
        v-model:page-size="pageSize" :page-sizes="[5, 10, 20, 30, 40]" :background="true"
        layout="prev, pager, next, jumper, ->, sizes, total " :total="total" />
      <!-- 抽屉组件 -->
      <el-drawer v-model="drawer">
        <template #header>
          <h4>查看商品的详情</h4>
        </template>
        <template #default>
          <el-row style="margin:10px 0px">
            <el-col :span="6">名称</el-col>
            <el-col :span="18">{{ skuInfo?.skuName }}</el-col>
          </el-row>
          <el-row style="margin:10px 0px">
            <el-col :span="6">描述</el-col>
            <el-col :span="18">{{ skuInfo?.skuDesc }}</el-col>
          </el-row>
          <el-row style="margin:10px 0px">
            <el-col :span="6">价格</el-col>
            <el-col :span="18">{{ skuInfo?.price }}</el-col>
          </el-row style="margin:10px 0px">
          <el-row>
            <el-col :span="6">平台属性</el-col>
            <el-col :span="18">
              <el-tag v-for="item in skuInfo?.skuAttrValueList" :key="item.id" style="margin:5px">{{
                item.valueName }}</el-tag>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">销售属性</el-col>
            <el-col :span="18">
              <el-tag v-for="item in skuInfo?.skuSaleAttrValueList" :key="item.id" style="margin:5px">{{
                item.saleAttrValueName }}</el-tag>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">商品图片</el-col>
            <el-col :span="18">
              <el-carousel :interval="4000" type="card" height="200px">
                <el-carousel-item v-for="item in skuInfo?.skuImageList" :key="item">
                  <img :src="item.imgUrl" alt="" style="width:100%;height:100%;">
                </el-carousel-item>
              </el-carousel>
            </el-col>
          </el-row>
        </template>
      </el-drawer>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
// 引入请求
import { reqCancelSku, reqRemoveSku, reqSaleSku, reqSkuInfo, reqSkuList } from '@/api/product/sku/index'
import type { SkuResponseData, SkuData } from '@/api/product/sku/type'
import { ElMessage } from 'element-plus'
import type { SkuInfoData } from '@/api/product/sku/type'
// 分页器当前页码
let pageNo = ref<number>(1)
// 每一页展示几条数据
let pageSize = ref<number>(5)
let total = ref<number>(0)
let skuArr = ref<SkuData[]>([])
let drawer = ref<boolean>(false)
let skuInfo = ref<SkuData>()
// 组件挂载完毕
onMounted(() => {
  getHasSku()
})
const getHasSku = async (paper = 1) => {
  pageNo.value = paper
  let result: SkuResponseData = await reqSkuList(pageNo.value, pageSize.value)
  console.log(result)
  if (result.code === 200) {
    total.value = result.data.total
    skuArr.value = result.data.records
  }
}
// 分页器下拉菜单发生变化触发
const handler = () => {
  getHasSku()
}
// 商品的上架与下架
const updateSale = async (row: SkuData) => {
  const result = await reqCancelSku(row.id)
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: '商品下架成功',
    })
    // 发请求获取当前更新完毕的全部的已有的SPU
    getHasSku(pageNo.value)
  } else {
    let result = await reqSaleSku(row.id as number)
    if (result.code === 200) {
      ElMessage({
        type: 'success',
        message: '商品上架成功',
      })
      getHasSku(pageNo.value)
    }
  }
}
  // 更新已有的SKU
  const updateSku = () => {
    ElMessage({ type: 'success', message: '程序员在努力的更新中...' })
  }
  // 查看商品详情按钮的回调
  const findSku = async (row: SkuData) => {
    drawer.value = true
    let result: SkuInfoData = await reqSkuInfo(row.id as number)
    if (result.code === 200) {
      skuInfo.value = result.data
    }
  }
  // 删除某一个已有的商品
  const removeSku = async (id: number) => {
    let result = await reqRemoveSku(id)
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: '删除成功'
      })
      getHasSku(skuArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
    } else {
      ElMessage({
        type: "error",
        message: '删除失败'
      })
    }
  }
</script>

<style scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
