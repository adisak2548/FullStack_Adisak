import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';  // ✅ แก้ตรงนี้

// views
import Main from '../views/main.vue'
import NotFound from '../views/NotFound.vue'
import EvaluationForm from '../views/evaluationform.vue'

// pages
import ProfilePage from '../pages/profilepage.vue'
import SignUp from '../pages/signup.vue'
import SignIn from '../pages/signin.vue'

// components
import EvaluatorAssignments from '../components/evaluator/evaluatorAssignments.vue'
import TeachersAssignments from '../components/teacher/TeachersAssignments.vue'

const routes = [
  {
    path: '/',
    component: Main
  },
  {
    path: '/signin',
    component: SignIn
  },
  {
    path: '/signup',
    component: SignUp
  },
  {
    path: '/profile',
    component: ProfilePage,
    meta: { requiresAuth: true }
  },
  {
    path: '/evaluator',
    component: EvaluatorAssignments,
    meta: { requiresAuth: true }
  },
  {
    path: '/teachers',
    component: TeachersAssignments,
    meta: { requiresAuth: true }
  },
  {
    path: '/evaluator/assignments/:id',
    component: EvaluationForm,
    props: true,
    meta: { requiresAuth: true }
  },
  {
    path: '/reports',
    component: () => import('../views/reports.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    component: () => import('../pages/dashboard.vue'),
    meta: { requiresAuth: true, adminOnly: true }
  },
  {
    path: '/:catchAll(.*)',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  
  // กู้คืนข้อมูล auth จาก localStorage
  if (!auth.isLogin) {
    auth.restore()
  }

  // ตรวจสอบว่าต้อง login หรือไม่
  if (to.meta.requiresAuth && !auth.isLogin) {
    alert('กรุณาเข้าสู่ระบบก่อน')
    return next('/signin')
  }

  // ตรวจสอบว่าต้องเป็น admin หรือไม่
  if (to.meta.adminOnly && auth.role !== 'admin') {
    alert('คุณไม่มีสิทธิ์เข้าถึงหน้านี้ (Admin เท่านั้น)')
    return next('/')
  }

  next()
})

export default router