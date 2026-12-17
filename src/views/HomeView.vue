<template>
  <div>
    <HeroSection />

    <!-- Layanan unggulan -->
    <section class="py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div v-if="sedangMemuat" class="w-full max-w-xl animate-pulse space-y-3">
            <div class="h-3 w-28 rounded-full bg-timber/40"></div>
            <div class="h-10 w-4/5 rounded-2xl bg-timber/40"></div>
          </div>
          <div v-else>
            <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">{{ content.pages.home.layananEyebrow }}</p>
            <h2 class="font-display mt-3 max-w-xl text-4xl font-bold leading-tight text-loam md:text-5xl">
              {{ content.pages.home.layananTitle }}
            </h2>
          </div>
          <RouterLink to="/layanan" class="inline-flex items-center pr-2 font-bold text-moss hover:text-clay">
            Semua layanan <i class="fa-solid fa-arrow-right ml-1.5"></i>
          </RouterLink>
        </div>
        <div v-if="sedangMemuat" class="mt-10 grid gap-8 md:grid-cols-3" aria-busy="true" aria-label="Memuat layanan">
          <div
            v-for="n in 3"
            :key="n"
            class="h-80 animate-pulse border border-timber/50 bg-cream p-8 shadow-soft"
            :class="radiusCycle[(n - 1) % radiusCycle.length]"
          >
            <div class="h-14 w-14 rounded-2xl bg-timber/40"></div>
            <div class="mt-6 h-7 w-2/3 rounded-xl bg-timber/40"></div>
            <div class="mt-3 h-4 w-full rounded-full bg-timber/30"></div>
            <div class="mt-2 h-4 w-4/5 rounded-full bg-timber/30"></div>
            <div class="mt-6 space-y-2 border-t border-timber/40 pt-5">
              <div class="h-4 w-3/4 rounded-full bg-timber/30"></div>
              <div class="h-4 w-2/3 rounded-full bg-timber/30"></div>
            </div>
          </div>
        </div>
        <div v-else class="group mt-10 grid gap-8 md:grid-cols-3">
          <LayananCard
            v-for="(item, i) in content.layanan.slice(0, 3)"
            :key="i"
            :item="item"
            :radius-class="radiusCycle[i % radiusCycle.length]"
          />
        </div>
      </div>
    </section>

    <LangkahPesan />

    <!-- Paket terlaris -->
    <section class="py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div v-if="sedangMemuat" class="w-full max-w-xl animate-pulse space-y-3">
            <div class="h-3 w-32 rounded-full bg-timber/40"></div>
            <div class="h-10 w-4/5 rounded-2xl bg-timber/40"></div>
          </div>
          <div v-else>
            <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">{{ content.pages.home.menuEyebrow }}</p>
            <h2 class="font-display mt-3 max-w-xl text-4xl font-bold leading-tight text-loam md:text-5xl">
              {{ content.pages.home.menuTitle }}
            </h2>
          </div>
          <RouterLink to="/paket" class="inline-flex items-center pr-2 font-bold text-moss hover:text-clay">
            Semua paket <i class="fa-solid fa-arrow-right ml-1.5"></i>
          </RouterLink>
        </div>
        <div v-if="sedangMemuat" class="mt-10 grid gap-8 md:grid-cols-3" aria-busy="true" aria-label="Memuat menu andalan">
          <div
            v-for="n in 3"
            :key="n"
            class="flex h-[28rem] animate-pulse flex-col overflow-hidden border border-timber/50 bg-cream shadow-soft"
            :class="radiusCycle[(n - 1) % radiusCycle.length]"
          >
            <div class="h-52 w-full bg-timber/40"></div>
            <div class="flex flex-1 flex-col p-6">
              <div class="h-7 w-2/3 rounded-xl bg-timber/40"></div>
              <div class="mt-3 h-4 w-full rounded-full bg-timber/30"></div>
              <div class="mt-2 h-4 w-4/5 rounded-full bg-timber/30"></div>
              <div class="mt-auto flex items-center justify-between border-t border-timber/40 pt-4">
                <div class="h-8 w-28 rounded-xl bg-timber/40"></div>
                <div class="h-10 w-24 rounded-full bg-clay/30"></div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="mt-10 grid gap-8 md:grid-cols-3">
          <MenuCard
            v-for="(paket, i) in content.menuAndalan.slice(0, 3)"
            :key="i"
            :paket="paket"
            :radius-class="radiusCycle[i % radiusCycle.length]"
          />
        </div>
      </div>
    </section>

    <!-- Testimoni & FAQ dihapus atas permintaan pemilik -->

    <CtaBanner />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import HeroSection from '@/components/HeroSection.vue'
import LayananCard from '@/components/LayananCard.vue'
import MenuCard from '@/components/MenuCard.vue'
import LangkahPesan from '@/components/LangkahPesan.vue'
import CtaBanner from '@/components/CtaBanner.vue'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const sedangMemuat = computed(() => !content.loaded && content.loading)

const radiusCycle = ['card-radius-1', 'card-radius-2', 'card-radius-3', 'card-radius-4', 'card-radius-5', 'card-radius-6']

</script>
