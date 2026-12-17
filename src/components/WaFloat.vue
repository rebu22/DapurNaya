<template>
  <a
    :href="content.waLink('Halo DapurNaya! Saya mau tanya-tanya tentang catering.')"
    target="_blank"
    rel="noopener"
    aria-label="Hubungi DapurNaya lewat WhatsApp"
    class="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-xl text-white shadow-float transition-all duration-300 hover:scale-110 active:scale-95 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 sm:text-2xl"
  >
    <i class="fa-brands fa-whatsapp"></i>
  </a>
</template>

<script setup>
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
</script>
