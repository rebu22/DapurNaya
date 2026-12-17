<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[80] flex items-center justify-center bg-loam/70 p-4 backdrop-blur-sm"
        @click.self="tutup"
        role="dialog"
        aria-modal="true"
        aria-label="Pratinjau foto galeri"
      >
        <div class="card-radius-2 relative w-full max-w-3xl overflow-hidden bg-cream shadow-float">
          <div class="relative">
            <img :src="foto.src" :alt="foto.judul" class="max-h-[70vh] w-full object-cover" decoding="async" />
            <button
              v-if="total > 1"
              type="button"
              @click="emit('prev')"
              class="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-loam/75 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-moss active:scale-95"
              aria-label="Foto sebelumnya"
            >
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button
              v-if="total > 1"
              type="button"
              @click="emit('next')"
              class="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-loam/75 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-moss active:scale-95"
              aria-label="Foto berikutnya"
            >
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
          <div class="flex items-center justify-between gap-4 p-5 sm:p-6">
            <div>
              <p class="text-xs font-extrabold uppercase tracking-[0.18em] text-clay">
                {{ foto.kategori }}
                <span v-if="total > 1" class="ml-2 text-grass">({{ indeks + 1 }} / {{ total }})</span>
              </p>
              <p class="font-display mt-1 text-xl font-bold text-loam">{{ foto.judul }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="tutup"
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-moss text-mist transition-all duration-300 hover:scale-105 hover:bg-sienna active:scale-95"
                aria-label="Tutup pratinjau"
              >
                <i class="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onUnmounted, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  foto: { type: Object, default: () => ({ src: '', judul: '', kategori: '' }) },
  indeks: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
})
const emit = defineEmits(['update:modelValue', 'prev', 'next'])

const tutup = () => emit('update:modelValue', false)

const onKey = (e) => {
  if (!props.modelValue) return
  if (e.key === 'Escape') tutup()
  else if (e.key === 'ArrowLeft' && props.total > 1) emit('prev')
  else if (e.key === 'ArrowRight' && props.total > 1) emit('next')
}

watch(
  () => props.modelValue,
  (buka) => {
    document.body.style.overflow = buka ? 'hidden' : ''
    if (buka) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  },
  { immediate: true },
)

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>
