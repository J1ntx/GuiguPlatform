<template>
  <div>
    <!-- 三级分类 -->
    <Category :scene="scene"></Category>
    <el-card style="margin: 10px 0px">
      <div v-show="scene === 0">
        <el-button
          @click="addSpu"
          type="primary"
          size="default"
          icon="Plus"
          :disabled="categoryStore.c3Id ? false : true"
        >
          添加SPU
        </el-button>
        <el-table border style="margin: 10px 0px" :data="records">
          <el-table-column
            width="80px"
            label="序号"
            type="index"
            align="center"
          ></el-table-column>
          <el-table-column label="SPU名称" prop="spuName"></el-table-column>
          <el-table-column
            label="SPU描述"
            prop="description"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column label="SPU操作">
            <template #="{ row, $index }">
              <el-button
                type="primary"
                size="small"
                icon="Plus"
                title="添加SKU"
                @click="addSku(row)"
              ></el-button>
              <el-button
                type="primary"
                size="small"
                icon="Edit"
                title="修改SPU"
                @click="updateSpu(row)"
              ></el-button>
              <el-button
                type="primary"
                size="small"
                icon="View"
                title="查看SKU列表"
                @click="findSku(row)"
              ></el-button>
              <el-popconfirm
                :title="`你确定要删除${row.spuName}吗?`"
                width="200px"
                @confirm="deleteSpu"
              >
                <template #reference>
                  <el-button
                    type="primary"
                    size="small"
                    icon="Delete"
                    title="删除SPU"
                  ></el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
        <!-- 分页器 -->
        <el-pagination
          @current-change="getHasSpu"
          @size-change="changeSize"
          v-model:current-page="pageNo"
          v-model:page-size="pageSize"
          :page-sizes="[3, 5, 7, 9]"
          :background="true"
          layout=" prev, pager, next, jumper,->,sizes,total"
          :total="total"
        />
      </div>
      <!-- 添加SPU|修改SPU子组件 -->
      <SpuForm
        ref="spu"
        v-show="scene === 1"
        @changeScene="changeScene"
      ></SpuForm>
      <!-- 添加SKU子组件 -->
      <SkuForm
        ref="sku"
        v-show="scene === 2"
        @changeScene="changeScene"
      ></SkuForm>
      <!-- dialo对话框：展示已有的SKU数据 -->
      <el-dialog title="SPU列表" v-model="show">
        <el-table :data="skuArr" border>
          <el-table-column label="SKU名字" prop="skuName"></el-table-column>
          <el-table-column label="SKU价格" prop="price"></el-table-column>
          <el-table-column label="SKU重量" prop="weight"></el-table-column>
          <el-table-column label="SKU图片">
            <template #="{ row }">
              <img
                :src="row.skuDefaultImg"
                alt=""
                style="width: 100px; height: 100px"
              />
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type {
  HasSpuResponseData,
  SkuData,
  SpuData,
} from '@/api/product/spu/type'
import { onBeforeMount, onBeforeUnmount, ref, watch } from 'vue'
import { reqHasSpu, reqRemoveSpu, reqSkuList } from '@/api/product/spu'
import SpuForm from './spuForm.vue'
import SkuForm from './skuForm.vue'
import useCategoryStore from '@/store/modules/category'
import type { Records } from '@/api/product/spu/type'
import { ElMessage } from 'element-plus'
let categoryStore = useCategoryStore()
let scene = ref(0) //0：显示已有SPU 1：添加或者修改已有SPU 2：添加SKU的结构
// 分页器默认页码
let pageNo = ref<number>(1)
// 每一页展示的数据
let pageSize = ref<number>(3)
// 存储已有的SPU的数据
let records = ref<Records>([])
// 存储已有的SPU的总个数
let total = ref<number>(0)
// 获取子组件实例SpuForm
let spu = ref<any>()
let sku = ref<any>()
// 存储全部的SKU数据
let skuArr = ref<SkuData[]>()
let show = ref<boolean>(false)
// 监听三级分类ID的变化
watch(
  () => categoryStore.c3Id,
  () => {
    if (!categoryStore.c3Id) return
    getHasSpu()
  },
)
// 获取某三级分类下全部的已有的SPU
const getHasSpu = async (paper = 1) => {
  pageNo.value = paper
  let result: HasSpuResponseData = await reqHasSpu(
    pageNo.value,
    pageSize.value,
    categoryStore.c3Id,
  )
  // console.log(result)
  if (result.code === 200) {
    records.value = result.data.records
    total.value = result.data.total
  }
}
const changeSize = () => {
  getHasSpu()
}
// 添加新的SPU按钮的回调
const addSpu = () => {
  // 切换为场景1：添加与修改已有SPU的结构->SpuForm
  scene.value = 1
  // 点击添加Spu按钮，调用子组件的方法初始化数据
  spu.value.initAddSpu(categoryStore.c3Id)
}
const updateSpu = (row: SpuData) => {
  scene.value = 1
  // console.log(row)
  // 调用子组件实例方法获取完整已有的SPU的数据
  spu.value.initHasSpuData(row)
}
// 子组件SpuForm绑定自定义事件：目前是让子组件通知父组件切换场景为0
const changeScene = (obj: any) => {
  scene.value = obj.flag
  if (obj.params === 'update') {
    getHasSpu(pageNo.value)
  } else {
    getHasSpu()
  }
}
// 添加SKU按钮
const addSku = (row: SpuData) => {
  // 点击添加SKU按钮切换场景为2
  scene.value = 2
  sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
// 查看SKU列表数据
const findSku = async (row: SpuData) => {
  let result = await reqSkuList(row.id as number)
  if (result.code === 200) {
    skuArr.value = result.data
    // 对话框显示出来
    show.value = true
  }
}
// 删除SPU数据
const deleteSpu = async (row: SpuData) => {
  let result = await reqRemoveSpu(row.id as number)
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
    // 获取剩余的SPU数据
    getHasSpu(records.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage({
      type: 'error',
      message: '删除失败',
    })
  }
}
// 路由组件销毁前，清空仓库关于分类的数据
onBeforeUnmount(() => {
  categoryStore.$reset()
})
</script>

<style scoped></style>
