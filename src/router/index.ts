import { createRouter, createWebHistory } from 'vue-router'
import DataKaryawan from '@/components/DataKaryawan.vue'
import Kehadiran from '@/components/Kehadiran.vue'
import Pengajuan from '@/components/Pengajuan.vue'
import Overview from '@/components/Overview.vue'
import Pengaturan from '@/components/Pengaturan.vue'
import DetailKaryawan from '@/components/DetailKaryawan.vue'
import Login from '@/components/Login.vue'
import { isAuthenticated } from '@/stores'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: {
        title: 'Masuk ke Akun'
      }
    },
    {
      path: '/',
      name: 'overview',
      component: Overview,
      meta: {
        title: 'Overview'
      }
    },
    {
      path: '/DataKaryawan',
      alias: ['/datakaryawan', '/karyawan'],
      name: 'DataKaryawan',
      component: DataKaryawan,
      meta: {
        title: 'Data Karyawan'
      }
    },
    {
      path: '/karyawan/:id',
      name: 'DetailKaryawan',
      component: DetailKaryawan,
      meta: {
        title: 'Detail Karyawan'
      }
    },
    {
      path: '/Kehadiran',
      alias: '/kehadiran',
      name: 'Kehadiran',
      component: Kehadiran,
      meta: {
        title: 'Kehadiran'
      }
    },
    {
      path: '/Cuti',
      alias: '/cuti',
      name: 'pengajuan cuti',
      component: Pengajuan,
      meta: {
        title: 'Pengajuan Cuti'
      }
    },
    {
      path: '/Pengaturan',
      alias: '/pengaturan',
      name: 'Pengaturan',
      component: Pengaturan,
      meta: {
        title: 'Pengaturan Sistem'
      }
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (to.name !== 'login' && !isAuthenticated.value) {
    next({ name: 'login' })
  } else if (to.name === 'login' && isAuthenticated.value) {
    next({ name: 'overview' })
  } else {
    next()
  }
})

export default router
