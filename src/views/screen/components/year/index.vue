<template>
  <div class="box7">
    <div class="title">
      <p>年度游客量对比</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
// 获取DOM节点
let charts = ref()
onMounted(() => {
  let myechart = echarts.init(charts.value)
  myechart.setOption({
    title: {
      text: '散点图',
      left: '40%',
      textStyle: {
        color: 'white',
      },
    },
    xAxis: {
      type: 'category',
      show: true,
    },
    yAxis: {
      show: false,
    },
    grid: {
      left: 20,
      bottom: 20,
      right: 0,
      top: 25,
    },
    series: {
      type: 'scatter',
      data: [33, 88, 21, 9, 788, 234, 1213, 1231, 88, 333, 123, 1213],
      // 标记图形的设置
      symbol: 'diamand',
      symbolSize: 12,
      label: {
        show: true,
        position: 'top',
        color: 'skublue',
      },
      // 散点图标记的颜色
      itemStyle: {
        color: 'cyan',
      },
    },
  })
})
</script>

<style scoped lang="scss">
.box7 {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 20px 0 0 0;

  .title {
    p {
      color: white;
      font-size: 18px;
    }
  }
  .charts {
    height: calc(100% - 30px);
  }
}
</style>
