<template>
  <div class="box5">
    <div class="title">
      <p>未来7天游客数量趋势图</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="charts" ref="line"></div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
// 获取图形图标的节点
let line = ref()
onMounted(() => {
  let myecharts = echarts.init(line.value)
  // 设置配置项
  myecharts.setOption({
    // 标题组件
    title: {
      left: '40px',
      text: '访问量',
    },
    // x|y轴
    xAxis: {
      type: 'category',
      // 两侧不留白
      boundaryGap: false,
      splitLine: {
        show: false,
      },
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: {
        show: true,
      },
    },
    yAxis: {
      splitLine: {
        show: false,
      },
      // 轴线的设置
      axisLine: {
        show: true,
      },
      // 刻度
      axisTick: {
        show: true,
      },
    },
    grid: {
      left: 40,
      top: 40,
      right: 10,
      bottom: 20,
    },
    // 系列
    series: [
      {
        type: 'line',
        data: [120, 1240, 66, 2299, 321, 890, 1200],
        smooth: true,
        // 区域填充样式
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(136, 96, 221, 0.7)' },
              { offset: 1, color: 'rgba(54, 39, 102, 0.1)' },
            ],
            global: false,
          },
        },
      },
    ],
  })
})
</script>

<style scoped lang="scss">
.box5 {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 0px 10px;

  .title {
    margin-left: 10px;

    p {
      color: white;
      font-size: 20px;
    }
  }

  .charts {
    height: calc(100% - 40px);
  }
}
</style>
