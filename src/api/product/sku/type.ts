export interface ResponseData {
  code: number
  message: string
  ok: boolean
}
// 定义SKU对象的ts类型
export interface Attr {
  attrId: number | string //平台属性的ID
  valueId: number | string //属性值的ID
}
export interface saleAttr {
  saleAttrId: number | string //销售属性的ID
  saleAttrValueId: number | string //销售属性值的ID
}
export interface SkuData {
  category3Id: string | number //三级分类ID
  spuId: string | number
  tmId: string | number //spu品牌的ID
  sKuName: string //sku的名字
  price: string | number //sku价格
  weight: number | string //sku重量
  skuDesc: string //sku描述
  skuAttrValueList?: Attr[]
  skuSaleAttrValueList?: saleAttr[]
  skuDefaultImg: string
}

// 获取SKU接口返回的数据ts类型
export interface SkuResponseData extends ResponseData {
  data: {
    records: SkuData[]
    total: number
    size: number
    current: number
    orders: []
    optimizeCountSql: boolean
    hitCount: false
    countId: null
    maxLimit: null
    searchCount: true
    pages: 16
  }
}
