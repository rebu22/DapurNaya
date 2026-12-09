<template>
  <div class="min-h-screen bg-stone/40">
    <div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
      <!-- Sidebar desktop / bar atas mobile -->
      <aside class="shrink-0 lg:sticky lg:top-6 lg:h-fit lg:w-64">
        <div class="admin-card !p-5">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-full bg-moss text-xl text-mist">
              <i class="fa-solid fa-kitchen-set"></i>
            </span>
            <span class="leading-tight">
              <span class="font-display block text-xl font-bold text-loam">DapurNaya</span>
              <span class="block text-[10px] font-bold uppercase tracking-[0.2em] text-clay">Dashboard Admin</span>
            </span>
          </div>
          <p v-if="auth.user?.email" class="mt-3 truncate text-xs font-semibold text-grass">{{ auth.user.email }}</p>

          <nav class="mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Menu admin">
            <RouterLink
              v-for="menu in menus"
              :key="menu.path"
              v-slot="{ isActive }"
              :to="menu.path"
              custom
            >
              <a
                :href="menu.path"
                class="flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-bark transition-all hover:bg-moss/10 hover:text-moss lg:w-full"
                :class="menuAktif(menu, isActive) ? '!bg-moss !text-mist shadow-soft' : ''"
                @click.prevent="router.push(menu.path)"
              >
                <i :class="menu.ikon"></i>{{ menu.label }}
              </a>
            </RouterLink>
          </nav>

          <div class="mt-5 space-y-2 border-t border-timber/60 pt-4">
            <RouterLink to="/" class="admin-btn-soft w-full">
              <i class="fa-solid fa-store"></i> Lihat Website
            </RouterLink>
            <button type="button" class="admin-btn-danger w-full" @click="keluar">
              <i class="fa-solid fa-right-from-bracket"></i> Keluar
            </button>
          </div>
        </div>
      </aside>

      <main class="min-w-0 flex-1">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const menuAktif = (menu, isActive) =>
  menu.path === '/admin' ? route.path === '/admin' : isActive

const menus = [
  { path: '/admin', label: 'Ringkasan', ikon: 'fa-solid fa-chart-pie' },
  { path: '/admin/halaman', label: 'Teks Halaman', ikon: 'fa-solid fa-file-lines' },
  { path: '/admin/paket', label: 'Paket & Menu', ikon: 'fa-solid fa-book-open' },
  { path: '/admin/galeri', label: 'Galeri', ikon: 'fa-solid fa-images' },
  { path: '/admin/layanan', label: 'Layanan', ikon: 'fa-solid fa-bell-concierge' },
  { path: '/admin/faq', label: 'FAQ & Langkah', ikon: 'fa-solid fa-circle-question' },
  { path: '/admin/kontak', label: 'Kontak', ikon: 'fa-solid fa-address-book' },
]

async function keluar() {
  await auth.logout()
  await router.replace('/admin/login')
}
</script>
