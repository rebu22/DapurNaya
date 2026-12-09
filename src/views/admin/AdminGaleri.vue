<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Foto acara</p>
        <h1 class="font-display mt-2 text-4xl font-bold text-loam">Galeri</h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
          Upload foto baru langsung dari HP/laptop. Foto tersimpan di Supabase Storage dan langsung tayang di halaman Galeri setelah disimpan.
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" class="admin-btn-soft" @click="tambah">
          <i class="fa-solid fa-plus"></i> Tambah foto
        </button>
        <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpan">
          <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan galeri' }}
        </button>
      </div>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <datalist id="kategori-galeri">
      <option v-for="k in kategoriAcuan" :key="k" :value="k" />
    </datalist>

    <p v-if="!daftar.length" class="admin-card text-sm font-semibold text-grass">
      Belum ada foto. Klik “Tambah foto”, upload gambarnya, isi judul dan kategorinya.
    </p>

    <div class="grid gap-5 md:grid-cols-2">
      <article v-for="(foto, i) in daftar" :key="i" class="admin-card space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-lg font-bold text-loam">
            <span class="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-clay text-xs font-bold text-white">{{ i + 1 }}</span>
            {{ foto.judul || 'Tanpa judul' }}
          </h2>
          <div class="flex gap-2">
            <button type="button" class="admin-icon-btn" :disabled="i === 0" title="Naik" @click="pindah(daftar, i, -1)">
              <i class="fa-solid fa-arrow-up"></i>
            </button>
            <button type="button" class="admin-icon-btn" :disabled="i === daftar.length - 1" title="Turun" @click="pindah(daftar, i, 1)">
              <i class="fa-solid fa-arrow-down"></i>
            </button>
            <button type="button" class="admin-icon-btn danger" title="Hapus permanen" @click="hapus(i)">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>

        <ImageUpload v-model="foto.src" label="Foto" folder="galeri" />

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="admin-label">Judul foto</label>
            <input v-model="foto.judul" type="text" placeholder="cth. Prasmanan pernikahan di Gedung Sleman" class="admin-input" />
          </div>
          <div>
            <label class="admin-label">Kategori</label>
            <input v-model="foto.kategori" type="text" list="kategori-galeri" placeholder="Pernikahan, Hajatan, Kantor…" class="admin-input" />
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ImageUpload from '@/components/admin/ImageUpload.vue'
import { clone, pindah } from '@/components/admin/adminHelpers.js'
import { useContentStore } from '@/stores/content.js'
import { removeStorageImage } from '@/lib/supabase'

const content = useContentStore()
const daftar = ref([])
const menyimpan = ref(false)
const pesan = ref('')
const error = ref('')

const kategoriAcuan = computed(() =>
  [...new Set(['Semua', 'Pernikahan', 'Hajatan', 'Kantor', 'Syukuran', 'Dapur', 'Aqiqah', 'Harian',
    ...content.galeri.map((g) => g.kategori).filter(Boolean)])],
)

onMounted(async () => {
  await content.loadContent()
  daftar.value = clone(content.galeri)
})

function tambah() {
  daftar.value.push({ src: '', judul: '', kategori: '' })
}

async function hapus(i) {
  const foto = daftar.value[i]
  if (!confirm(`Hapus foto "${foto.judul || 'ini'}" secara permanen?`)) return
  daftar.value = daftar.value.filter((_, idx) => idx !== i)
  removeStorageImage(foto.src).catch(() => {})
}

async function simpan() {
  pesan.value = ''
  error.value = ''
  menyimpan.value = true
  try {
    const bersih = clone(daftar.value)
      .map((f) => ({ src: f.src?.trim() || '', judul: f.judul?.trim() || '', kategori: f.kategori?.trim() || '' }))
      .filter((f) => f.src)
    await content.saveSection('galeri', bersih)
    daftar.value = clone(content.galeri)
    pesan.value = 'Galeri tersimpan dan langsung tayang di website.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan galeri.'
  } finally {
    menyimpan.value = false
  }
}
</script>
