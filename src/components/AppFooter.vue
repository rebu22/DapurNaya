<template>
  <footer class="relative mt-8 overflow-hidden bg-moss text-mist">
    <div class="blob-a absolute -top-24 right-10 h-72 w-72 bg-clay/20 blur-3xl"></div>
    <div class="blob-b absolute -bottom-28 left-8 h-80 w-80 bg-sand/10 blur-3xl"></div>

    <div class="relative mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.1fr] lg:gap-12 lg:px-8">
      <div>
        <div class="flex items-center gap-3">
          <span class="flex h-12 w-12 items-center justify-center rounded-full bg-mist text-xl text-moss">
            <i class="fa-solid fa-kitchen-set"></i>
          </span>
          <span class="leading-tight">
            <span class="font-display block text-2xl font-bold">DapurNaya</span>
            <span class="block text-[11px] font-bold uppercase tracking-[0.2em] text-sand">Catering & Rantangan</span>
          </span>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-mist/80">
          {{ content.kontak.deskripsiFooter }}
        </p>
        <div class="mt-5 flex gap-3">
          <a v-for="sos in sosial" :key="sos.label" :href="sos.href" target="_blank" rel="noopener"
            :aria-label="sos.label"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:scale-105 hover:bg-clay">
            <i :class="sos.ikon"></i>
          </a>
        </div>
      </div>

      <nav aria-label="Tautan halaman" class="lg:justify-self-center">
        <h3 class="text-sm font-extrabold uppercase tracking-[0.18em] text-sand">Jelajahi</h3>
        <ul class="mt-5 space-y-3 text-sm font-semibold">
          <li v-for="tautan in tautanNav" :key="tautan.path">
            <RouterLink :to="tautan.path" class="text-mist/80 transition-colors hover:text-white">
              {{ tautan.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="lg:justify-self-center">
        <h3 class="text-sm font-extrabold uppercase tracking-[0.18em] text-sand">Dapur Kami</h3>
        <ul class="mt-5 space-y-3 text-sm text-mist/80">
          <li><i class="fa-solid fa-location-dot mr-2 text-clay"></i>{{ content.kontak.alamat }}</li>
          <li><i class="fa-solid fa-clock mr-2 text-clay"></i>{{ content.kontak.jamOperasional }}</li>
          <li>
            <a :href="content.waLink('Halo DapurNaya!')" target="_blank" rel="noopener" class="font-bold transition-colors hover:text-white">
              <i class="fa-brands fa-whatsapp mr-2 text-clay"></i>{{ content.waDisplay }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="relative border-t border-white/15">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-mist/70 sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 DapurNaya Catering.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()

const tautanNav = [
  { path: '/', label: 'Beranda' },
  { path: '/layanan', label: 'Layanan' },
  { path: '/paket', label: 'Paket Menu' },
  { path: '/galeri', label: 'Galeri' },
  { path: '/pemesanan', label: 'Pemesanan' },
]

const sosial = computed(() =>
  [
    { label: 'Instagram DapurNaya', ikon: 'fa-brands fa-instagram', href: content.kontak.instagram },
    { label: 'Facebook DapurNaya', ikon: 'fa-brands fa-facebook-f', href: content.kontak.facebook },
    { label: 'TikTok DapurNaya', ikon: 'fa-brands fa-tiktok', href: content.kontak.tiktok },
    { label: 'WhatsApp DapurNaya', ikon: 'fa-brands fa-whatsapp', href: content.waLink('Halo DapurNaya!') },
  ].filter((s) => s.href),
)
</script>
