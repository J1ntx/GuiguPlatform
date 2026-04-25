<template>
  <div class="box">
    <div class="top">
      <p class="title">实时游客统计</p>
      <p class="bg"></p>
      <p class="right">
        可预约总量
        <span>99999</span>
        人
      </p>
    </div>
    <div class="number">
      <span v-for="(item, index) in People" :key="index">{{ item }}</span>
    </div>
    <!-- 盒子将来echarts展示图形图标的节点 -->
    <div class="charts" ref="charts">123</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
let People = ref('216908人')
import * as echarts from 'echarts'
// 水球图拓展插件
import 'echarts-liquidfill'
// 获取节点
let charts = ref()
onMounted(() => {
  // 获取echarts类的实例
  let mycharts = echarts.init(charts.value)
  // 设置实例的配置项
  mycharts.setOption({
    // 标题组件
    title: {
      text: '水球图',
      left: 10, // 距离左侧 10px，也可以用 'left'
      top: 10, // 距离顶部 10px，也可以用 'top'
    },
    // x轴与y轴组件
    xAxis: {},
    yAxis: {},
    // 系列：决定你想展示什么样的图形图标
    series: {
      type: 'liquidFill',
      data: [0.6],
      waveAnimation: true,
      animationDuration: 3,
      animationDurationUpdate: 0,
      radius: '100%', //半径
      outline: {
        borderDistance: 0,
        itemStyle: {
          color: '#87CEEB', // 天蓝色主体
          borderWidth: 2,
          borderColor: '#1E90FF', // 深蓝色边框
          shadowBlur: 20,
          shadowColor: 'rgba(30, 144, 255, 0.6)', // 蓝色柔和阴影
        },
      },
    },

    // 布局组件
    grid: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    },
  })
})
</script>

<style scoped lang="scss">
.box {
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: 100% 100%;
  margin-top: 10px;

  .top {
    margin-left: 20px;

    .title {
      color: white;
      font-size: 20px;
    }

    .bg {
      width: 68px;
      height: 7px;
      background: url(../../images/dataScreen-title.png) no-repeat;
      background-size: 100% 100%;
      margin-top: 10px;
    }

    .right {
      float: right;
      color: white;
      font-size: 20px;

      span {
        color: yellowgreen;
      }
    }
  }

  .number {
    padding: 10px;
    margin-top: 30px;
    display: flex;

    span {
      flex: 1;
      height: 40px;
      text-align: center;
      line-height: 40px;
      background: url(../../images/total.png);
      background-size: 100% 100%;
      color: #29fcff;
    }
  }

  .charts {
    width: 100%;
    height: 250px;
  }
}
</style>
