<template>
  <section class="relative overflow-hidden">
    <div class="blob-a absolute -left-24 top-10 h-96 w-96 bg-sand/50 blur-3xl"></div>
    <div class="blob-b absolute -right-28 top-64 h-[28rem] w-[28rem] bg-clay/15 blur-3xl"></div>

    <div
      class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-20"
    >
      <div v-if="sedangMemuat" class="max-w-2xl animate-pulse" aria-busy="true" aria-label="Memuat konten beranda">
        <div class="mt-6 h-12 w-4/5 rounded-2xl bg-timber/40 md:h-16"></div>
        <div class="mt-3 h-12 w-3/5 rounded-2xl bg-timber/40 md:h-16"></div>
        <div class="mt-6 h-5 w-full rounded-full bg-timber/30"></div>
        <div class="mt-3 h-5 w-5/6 rounded-full bg-timber/30"></div>
        <div class="mt-8 flex flex-col gap-4 sm:flex-row">
          <div class="h-14 w-48 rounded-full bg-moss/25"></div>
          <div class="h-14 w-48 rounded-full bg-clay/20"></div>
        </div>
      </div>
      <div v-else class="max-w-2xl">
        <h1 class="font-display mt-6 text-5xl font-bold leading-[1.05] text-loam md:text-7xl">
          {{ content.pages.home.heroTitle }}
          <span class="italic text-clay">{{ content.pages.home.heroAccent }}</span>
        </h1>
        <p class="mt-6 text-lg leading-relaxed text-bark">
          {{ content.pages.home.heroDesc }}
        </p>
        <div class="mt-8 flex flex-col gap-4 sm:flex-row">
          <RouterLink
            to="/paket"
            class="rounded-full bg-moss px-10 py-4 text-center text-base font-bold text-mist shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-lift active:scale-95"
          >
            Lihat Paket Menu
          </RouterLink>
          <RouterLink
            to="/pemesanan"
            class="rounded-full border-2 border-clay px-10 py-4 text-center text-base font-bold text-clay transition-all duration-300 hover:scale-105 hover:bg-clay hover:text-white active:scale-95"
          >
            Minta Penawaran
          </RouterLink>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-lg">
        <div class="blob-c absolute -inset-6 bg-moss/10 blur-2xl"></div>
        <div
          v-if="sedangMemuat"
          class="relative aspect-[4/3] w-full -rotate-2 animate-pulse rounded-[2rem] border-4 border-white bg-timber/40 shadow-float"
        ></div>
        <img
          v-else
          :src="content.pages.home.heroImage"
          alt="Hidangan prasmanan DapurNaya yang tersaji hangat"
          class="relative w-full -rotate-2 rounded-[2rem] border-4 border-white object-cover shadow-float transition-transform duration-700 hover:rotate-0 hover:scale-[1.02]"
          loading="eager"
          decoding="async"
        />
        <div
          class="absolute -bottom-6 -left-4 flex h-16 w-16 items-center justify-center rounded-full border border-timber/50 bg-cream text-sm font-extrabold text-moss shadow-float sm:-left-8"
        >
          10/10
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const sedangMemuat = computed(() => !content.loaded && content.loading)
</script>
