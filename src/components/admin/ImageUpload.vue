<template>
  <div>
    <label class="admin-label">{{ label }}</label>
    <div class="flex flex-col gap-3 sm:flex-row sm:items-start">
      <img
        v-if="modelValue"
        :src="modelValue"
        alt="Pratinjau"
        class="h-28 w-full rounded-2xl border border-timber/60 object-cover sm:w-40"
      />
      <div class="min-w-0 flex-1 space-y-2">
        <input
          v-model="urlTeks"
          type="url"
          placeholder="Link gambar (https://…) atau upload di bawah"
          class="admin-input"
          @change="emit('update:modelValue', urlTeks.trim())"
          @blur="emit('update:modelValue', urlTeks.trim())"
        />
        <div class="flex flex-wrap items-center gap-2">
          <label class="admin-btn-soft cursor-pointer">
            <i class="fa-solid fa-cloud-arrow-up"></i>
            {{ uploading ? 'Mengunggah…' : 'Upload dari HP/Laptop' }}
            <input type="file" accept="image/jpeg,image/png,image/webp" class="hidden" :disabled="uploading" @change="unggah" />
          </label>
          <span class="text-xs font-semibold text-grass">JPG/PNG/WebP, maks 5 MB (otomatis dikompres ke WebP)</span>
        </div>
        <p v-if="error" class="text-xs font-bold text-sienna">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { supabase } from '@/lib/supabase'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: 'Foto' },
  folder: { type: String, default: 'uploads' },
})
const emit = defineEmits(['update:modelValue'])

const urlTeks = ref(props.modelValue || '')
const uploading = ref(false)
const error = ref('')

watch(
  () => props.modelValue,
  (v) => {
    if (v !== urlTeks.value) urlTeks.value = v || ''
  },
)

/**
 * Mengompresi dan mengonversi gambar ke format WebP menggunakan Canvas sebelum diunggah.
 * Jika konversi gagal atau ukuran hasil lebih besar dari file WebP asli, file asli dikembalikan.
 */
async function kompresKeWebP(file, maxDimensi = 1600, kualitas = 0.82) {
  const objectUrl = URL.createObjectURL(file)
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = reject
      image.src = objectUrl
    })

    let { width, height } = img
    if (width > maxDimensi || height > maxDimensi) {
      const rasio = Math.min(maxDimensi / width, maxDimensi / height)
      width = Math.round(width * rasio)
      height = Math.round(height * rasio)
    }

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file

    ctx.drawImage(img, 0, 0, width, height)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', kualitas))
    if (!blob) return file

    if (file.type === 'image/webp' && blob.size >= file.size) {
      return file
    }

    const namaDasar = file.name.replace(/\.[^.]+$/, '')
    return new File([blob], `${namaDasar}.webp`, { type: 'image/webp' })
  } catch {
    return file
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

async function unggah(e) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  error.value = ''
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    error.value = 'File harus JPG, PNG, atau WebP.'
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    error.value = 'Ukuran file melebihi 5 MB. Kompres dulu ya.'
    return
  }
  if (!supabase) {
    error.value = 'Supabase belum diatur.'
    return
  }
  uploading.value = true
  try {
    const fileSiap = await kompresKeWebP(file)
    const namaBersih = fileSiap.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]+/g, '-')
      .replace(/^-+|-+$/g, '')
    const path = `${props.folder}/${Date.now()}-${namaBersih}`
    const { error: err } = await supabase.storage.from('images').upload(path, fileSiap, {
      contentType: fileSiap.type,
      upsert: false,
    })
    if (err) throw err
    const { data } = supabase.storage.from('images').getPublicUrl(path)
    urlTeks.value = data.publicUrl
    emit('update:modelValue', data.publicUrl)
  } catch (err) {
    error.value = err?.message || 'Gagal mengunggah gambar.'
  } finally {
    uploading.value = false
  }
}
</script>
