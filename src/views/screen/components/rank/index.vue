<template>
  <div class="box6">
    <div class="title">
      <p>热门景区排行</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <!-- 图形图表的容器 -->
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
      // 主标题
      text: '景区排行',
      // 标题的位置
      left: '50%',
      // 主标题文字样式
      textStyle: {
        color: 'skyblue',
        fontSize: '20px',
      },
      // 子标题
      subtext: '各大景区排行',
      // 子标题的样式
      subtextStyle: {
        color: 'skyblue',
        fontSize: '16px',
      },
    },
    xAxis: {
      type: 'category', //图形图表在x轴均匀分布展示
    },
    yAxis: {},
    // 布局组件
    grid: {
      left: 20,
      bottom: 20,
      right: 20,
    },
    // 系列:决定显示图形图标是哪一种的
    series: [
      {
        type: 'bar',
        data: [10, 20, 30, 40, 50, 60, 70],
        // 柱状图的：图形上的文本标签
        label: {
          show: true,
          // 文字的位置
          position: 'insideTop',
          // 文字颜色
          color: 'blue',
        },
        // 是否展示背景颜色
        showBackground: true,
        backgroundStyle: {
          // 底部背景的颜色
          color: '#ccc',
        },
        // 柱条的样式
        itemStyle: {
          borderRadius: [10, 10, 0, 0],
          // 柱条颜色
          color: function (data: any) {
            let arr = [
              'red',
              'orange',
              'yellowgreen',
              'green',
              'purple',
              'hotpink',
              'skyblue',
            ]
            return arr[data.dataIndex]
          },
        },
      },
      {
        type: 'line',
        data: [10, 20, 30, 40, 50, 60, 90],
        smooth: true,
      },
      {
        type: 'bar',
        data: [10, 20, 30, 40, 50, 60, 70],
        // 柱状图的：图形上的文本标签
        label: {
          show: true,
          // 文字的位置
          position: 'insideTop',
          // 文字颜色
          color: 'blue',
        },
        // 是否展示背景颜色
        showBackground: true,
        backgroundStyle: {
          // 底部背景的颜色
          color: '#ccc',
        },
        // 柱条的样式
        itemStyle: {
          borderRadius: [10, 10, 0, 0],
          // 柱条颜色
          color: function (data: any) {
            let arr = [
              'red',
              'orange',
              'yellowgreen',
              'green',
              'purple',
              'hotpink',
              'skyblue',
            ]
            return arr[data.dataIndex]
          },
        },
      },
    ],
    tooltip: {},
  })
})
</script>

<style scoped>
.box6 {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 20px 0px 0px 0px;

  .title {
    margin-left: 5px;

    p {
      color: white;
      font-size: 20px;
    }
  }

  .charts {
    height: calc(100% - 30px);
  }
}
</style>
