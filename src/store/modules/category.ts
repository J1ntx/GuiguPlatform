import { reqC1, reqC2, reqC3 } from '@/api/product/attr'
import { defineStore } from 'pinia'
import type { CategoryResponseData } from '@/api/product/attr/type'
import type { CategoryState } from './types/type'
let useCategoryStore = defineStore('Category', {
  state: (): CategoryState => {
    return {
      // 存储一级分类的数据和Id
      c1Arr: [],
      c1Id: '',
      //存储二级分类的数据和Id
      c2Arr: [],
      c2Id: '',
      //存储三级分类的数据和Id
      c3Arr: [],
      c3Id: '',
    }
  },
  actions: {
    async getC1() {
      let result: CategoryResponseData = await reqC1()
      if (result.code === 200) {
        this.c1Arr = result.data
      }
    },
    async getC2() {
      let result: CategoryResponseData = await reqC2(this.c1Id)
      if (result.code === 200) {
        this.c2Arr = result.data
      }
    },
    async getC3() {
      let result = await reqC3(this.c2Id)
      // console.log(result)
      if (result.code === 200) {
        this.c3Arr = result.data
      }
    },
  },

  getters: {},
})
export default useCategoryStore
