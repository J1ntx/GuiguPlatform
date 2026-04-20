// 路由鉴权
import router from '@/router/index'
import setting from './setting'
import nprogress from 'nprogress'
import 'nprogress/nprogress.css'
nprogress.configure({ showSpinner: false })
import pinia from './store'
import useUserStore from './store/modules/user'
let userStore = useUserStore(pinia)
// 全局守卫
//全局前置守卫
router.beforeEach(async (to, from, next) => {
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
          await userStore.userInfo()
          next()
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
router.afterEach((to, from, next) => {
  nprogress.done()
})
// 用户未登录：只能访问登录页
// 用户登录后：不可以访问登录页 其余都可以访问
