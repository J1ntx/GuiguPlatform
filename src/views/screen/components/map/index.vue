<template>
  <div class="box4" ref="map">我是地图组件</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
// 引入中国数组的JSON数组
import chinaJson from './china.json'
// 获取DOM元素
let map = ref()
// 注册中国地图
echarts.registerMap('china', chinaJson as any)
onMounted(() => {
  let mychart = echarts.init(map.value)
  // 设置配置项
  mychart.setOption({
    // 地图的组件geo
    geo: {
      map: 'china', //中国地图
      roam: true,
      // 地图位置的调试
      left: 72,
      right: 72,
      bottom: 0,
      top: 66,
      label: {
        color: 'white',
        show: true, //文字显示出来
        fontSize: 14,
      },
      // 每一个多边形的样式
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#00BFFF' }, // 顶部：亮天蓝
            { offset: 1, color: '#004080' }, // 底部：深海蓝
          ],
          global: false,
        },
        opacity: 0.8,
      },
      // 地图高亮的效果
      emphasis: {
        itemStyle: {
          color: 'skyBlue',
        },
        label: {
          fontSize: 40,
        },
      },
    },
    // 布局位置
    grid: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
    },
    series: {
      type: 'lines', //航线系列
      data: [
        {
          coords: [
            [116.405285, 39.904989], //起点
            [87.617733, 43.792818], //终点
          ],
        },
        {
          coords: [
            [116.405285, 39.904989],
            [121.473701, 31.230416],
          ],
        },
        // 3. 北京 → 广州
        {
          coords: [
            [116.405285, 39.904989],
            [113.264385, 23.12911],
          ],
        },
        // 4. 北京 → 成都
        {
          coords: [
            [116.405285, 39.904989],
            [104.065735, 30.659462],
          ],
        },
        // 5. 北京 → 哈尔滨
        {
          coords: [
            [116.405285, 39.904989],
            [126.642464, 45.753715],
          ],
        },
      ],
      lineStyle: {
        color: 'white',
        width: 5,
      },
      //是否显示特效
      effect: {
        show: true,
        symbol:
          'path://M30.9,53.2C16.8,53.2,5.3,41.7,5.3,27.6S16.8,2,30.9,2C45,2,56.4,13.5,56.4,27.6S45,53.2,30.9,53.2z M30.9,3.5C17.6,3.5,6.8,14.4,6.8,27.6c0,13.3,10.8,24.1,24.101,24.1C44.2,51.7,55,40.9,55,27.6C54.9,14.4,44.1,3.5,30.9,3.5z M36.9,35.8c0,0.601-0.4,1-0.9,1h-1.3c-0.5,0-0.9-0.399-0.9-1V19.5c0-0.6,0.4-1,0.9-1H36c0.5,0,0.9,0.4,0.9,1V35.8z M27.8,35.8 c0,0.601-0.4,1-0.9,1h-1.3c-0.5,0-0.9-0.399-0.9-1V19.5c0-0.6,0.4-1,0.9-1H27c0.5,0,0.9,0.4,0.9,1L27.8,35.8L27.8,35.8z',
        symbolSize: 10,
      },
    },
  })
})
</script>

<style scoped lang="scss"></style>
