import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { supabase } from '../lib/supabase'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { judul: 'Beranda' },
    },
    {
      path: '/layanan',
      name: 'layanan',
      component: () => import('../views/LayananView.vue'),
      meta: { judul: 'Layanan' },
    },
    {
      path: '/paket',
      name: 'paket',
      component: () => import('../views/PaketView.vue'),
      meta: { judul: 'Paket Menu' },
    },
    {
      path: '/galeri',
      name: 'galeri',
      component: () => import('../views/GaleriView.vue'),
      meta: { judul: 'Galeri' },
    },
    {
      path: '/pemesanan',
      name: 'pemesanan',
      component: () => import('../views/PemesananView.vue'),
      meta: { judul: 'Pemesanan' },
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: () => import('../views/AdminLoginView.vue'),
      meta: { judul: 'Login Admin', admin: true, publik: true },
    },
    {
      path: '/admin',
      component: () => import('../views/AdminView.vue'),
      meta: { judul: 'Admin', admin: true },
      children: [
        {
          path: '',
          name: 'admin-dashboard',
          component: () => import('../views/admin/AdminDashboard.vue'),
          meta: { judul: 'Ringkasan' },
        },
        {
          path: 'halaman',
          name: 'admin-halaman',
          component: () => import('../views/admin/AdminHalaman.vue'),
          meta: { judul: 'Halaman' },
        },
        {
          path: 'paket',
          name: 'admin-paket',
          component: () => import('../views/admin/AdminPaket.vue'),
          meta: { judul: 'Paket & Menu' },
        },
        {
          path: 'galeri',
          name: 'admin-galeri',
          component: () => import('../views/admin/AdminGaleri.vue'),
          meta: { judul: 'Galeri' },
        },
        {
          path: 'layanan',
          name: 'admin-layanan',
          component: () => import('../views/admin/AdminLayanan.vue'),
          meta: { judul: 'Layanan' },
        },
        {
          path: 'faq',
          name: 'admin-faq',
          component: () => import('../views/admin/AdminFaq.vue'),
          meta: { judul: 'FAQ & Langkah' },
        },
        {
          path: 'kontak',
          name: 'admin-kontak',
          component: () => import('../views/admin/AdminKontak.vue'),
          meta: { judul: 'Kontak & Tampilan' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: () => import('../views/NotFoundView.vue'),
      meta: { judul: 'Halaman tidak ditemukan' },
    },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

async function sesiAktif() {
  if (!supabase) return false
  const { data } = await supabase.auth.getSession()
  return Boolean(data?.session?.user)
}

router.beforeEach(async (to) => {
  const wajibLogin = to.matched.some((r) => r.meta.admin) && !to.meta.publik
  if (wajibLogin && !(await sesiAktif())) {
    return { name: 'admin-login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'admin-login' && (await sesiAktif())) {
    return { name: 'admin-dashboard' }
  }
  return true
})

function setRobots(nilai) {
  let el = document.querySelector('meta[name="robots"]')
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', 'robots')
    document.head.appendChild(el)
  }
  el.setAttribute('content', nilai)
}

router.afterEach((to) => {
  document.title = to.meta.judul
    ? `${to.meta.judul} — DapurNaya Catering`
    : 'DapurNaya Catering — Hangatnya Sajian Rumahan'
  // Halaman admin tidak boleh muncul di hasil pencarian Google.
  setRobots(to.matched.some((r) => r.meta.admin) ? 'noindex, nofollow' : 'index, follow')
})

export default router
