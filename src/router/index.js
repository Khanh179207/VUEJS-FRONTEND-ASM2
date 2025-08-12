import { createRouter, createWebHistory } from 'vue-router'
import DangKi from '../views/DangKi.vue'
import DangNhap from '../views/DangNhap.vue'
import TrangChinh from '../views/TrangChinh.vue'
import DangBai from '../views/DangBai.vue'
import ChiTiet1 from '@/views/ChiTiet1.vue'
import Lamborghini from '@/views/Lamborghini.vue' // Đúng đường dẫn file bạn tạo


const routes = [
  { path: '/dang-nhap', component: DangNhap },
  { path: '/dang-ki', component: DangKi },
  { 
    path: '/trang-chinh', 
    component: TrangChinh   // KHÔNG cần requiresAuth
  },
  { 
    path: '/dang-bai', 
    component: DangBai,
    meta: { requiresAuth: true } // Chỉ trang này mới cần đăng nhập
  },
  { path: '/', redirect: '/trang-chinh' }, // Trang chủ vào thẳng trang chính
  {
    path: '/hang/lamborghini',
    name: 'Lamborghini',
    component: Lamborghini
  },
  {
    path: '/chi-tiet/:id',
    name: 'ChiTiet',
    component: () => import('@/views/ChiTiet1.vue'),
    props: true,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  if (to.meta.requiresAuth && !isLogin) {
    alert('Vui lòng đăng ký hoặc đăng nhập để xem trang này.')
    next('/dang-nhap')
  } else {
    next()
  }
})

export default router
