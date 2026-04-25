// 路由鉴权
import router from '@/router/index'
import setting from './setting'
//@ts-ignore
import nprogress from 'nprogress'
import 'nprogress/nprogress.css'
nprogress.configure({ showSpinner: false })
import pinia from './store'
import useUserStore from './store/modules/user'
let userStore = useUserStore(pinia)
// 全局守卫
//全局前置守卫
router.beforeEach(async (to, _from, next) => {
  document.title = `${setting.title}-${to.meta.title}`
  nprogress.start()
  let token = userStore.token
  const username = userStore.username
  if (token) {
    // 用户登录判断
    if (to.path === '/login') {
      next({ path: '/' })
    } else {
      if (username) {
        next()
      } else {
        try {
          // 获取用户信息
          await userStore.userInfo()
          // 放行
          // 万一：刷新的时候是异步路由，有可能获取到用户信息、异步路由还没有加载完毕
          next({ ...to })
        } catch (error) {
          await userStore.userLogout()
          next({ path: '/login', query: { redirect: to.path } })
        }
      }
    }
  } else {
    // 用户未登录判断
    if (to.path === '/login') {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.path } })
    }
  }
})
// 全局后置守卫
router.afterEach(() => {
  nprogress.done()
})
// 用户未登录：只能访问登录页
// 用户登录后：不可以访问登录页 其余都可以访问
