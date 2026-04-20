import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// @ts-ignore
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// @ts-ignore
import 'virtual:svg-icons-register'
import globalComponent from '@/components/index'
import router from './router'
import pinia from '@/store/index'
import '@/styles/index.scss'
const app = createApp(App)
app.use(ElementPlus, {
  locale: zhCn,
})

app.use(globalComponent)
app.use(router)
import './permission'
app.mount('#app')
app.use(pinia)
