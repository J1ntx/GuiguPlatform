// 服务器全部接口返回的数据类型
export interface ResponseData {
  code: number,
  message: string,
  ok: boolean
}
// SPU数据的ts类型
export interface SpuData {
  id?: number,
  spuName: string,
  description: string,
  category3Id: number | string,
  tmId: number | string,
  spuSaleAttrList: null | SaleAttr[],
  spuImageList: null | SpuImg[]
}
// 数组：元素都是已有的spu数据的类型
export type Records = SpuData[]
// 定义获取已有的SPU接口返回的数据ts类型
export interface HasSpuResponseData extends ResponseData {
  data: {
    records: Records,
    total: number,
    size: number,
    current: number,
    searchCount: boolean,
    pages: number
  }
}
// 所有品牌数据的Ts类型
export interface Trademark {
  id: number,
  tmName: string,
  logoUrl: string
}
// 品牌接口返回的数据Ts类型
export interface AllTradeMark extends ResponseData {
  data: Trademark[]
}
// 商品图片的Ts类型
export interface SpuImg {
  id?: number,
  createTime?: string,
  updateTime?: string,
  spuId?: number,
  imgName?: string,
  imgUrl?: string,
  name?: string,
  url?: string
}
// 已有的SPU的图片墙数据的类型
export interface SpuHasImg extends ResponseData {
  data: [SpuImg]
}
// 已有的销售属性值对象ts类型
export interface SaleAttrValue {
  id?: number,
  createTime?: null,
  updateTime?: null,
  spuId?: number,
  baseSaleAttrId: number,
  saleAttrValueName: string,
  saleAttrName?: string,
  isChecked?: null
}
// 存储已有的销售属性值数组类型
export type spuSaleAttrValueList = SaleAttrValue[]
// 销售属性对象的ts类型
export interface SaleAttr {
  id?: number,
  createTime?: null,
  updateTime?: null,
  spuId?: number,
  baseSaleAttrId: number,
  saleAttrName: string,
  spuSaleAttrValueList: spuSaleAttrValueList,
  flag?: boolean,
  saleAttrValue?: string
}
// SPU已有的销售属性接口返回数据ts类型
export interface SaleAttrResponseData extends ResponseData {
  data: SaleAttr[]
}
//  已有的全部spu的返回数据ts类型
export interface HasSaleAttr {
  id: number,
  name: string
}
export interface HasSaleAttrResponseData extends ResponseData {
  data: HasSaleAttr[]
}

export interface Attr {
  attrId: number | string,//平台属性的ID
  valueId: number | string//属性值的ID
}
export interface saleAttr {
  saleAttrId: number | string,//销售属性的ID
  saleAttrValueId: number | string//销售属性值的ID
}
export interface SkuData {
  category3Id: string | number,//三级分类ID
  spuId: string | number,
  tmId: string | number,//spu品牌的ID
  sKuName: string,//sku的名字
  price: string | number,//sku价格
  weight: number | string,//sku重量
  skuDesc: string,//sku描述
  skuAttrValueList?: Attr[],
  skuSaleAttrValueList?: saleAttr[],
  skuDefaultImg:string
}
// 获取SKU数据接口的TS类型
export interface SkuInfoData extends ResponseData{
  data:SkuData[]
}