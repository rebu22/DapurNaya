<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Judul & deskripsi</p>
        <h1 class="font-display mt-2 text-4xl font-bold text-loam">Teks Halaman</h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
          Ubah judul besar dan deskripsi di Beranda, Layanan, Paket, Galeri, dan Pemesanan dari sini — lalu klik Simpan.
        </p>
      </div>
      <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpan">
        <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan teks halaman' }}
      </button>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <!-- Beranda -->
    <section class="admin-card space-y-5">
      <h2 class="font-display text-2xl font-bold text-loam"><i class="fa-solid fa-house mr-2 text-moss"></i>Beranda — Hero</h2>
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <label class="admin-label">Judul utama (bagian biasa)</label>
          <input v-model="form.home.heroTitle" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul utama (kata aksen, miring)</label>
          <input v-model="form.home.heroAccent" type="text" class="admin-input" placeholder="tersenyum." />
        </div>
      </div>
      <div>
        <label class="admin-label">Deskripsi hero</label>
        <textarea v-model="form.home.heroDesc" rows="3" class="admin-textarea"></textarea>
      </div>
      <ImageUpload v-model="form.home.heroImage" label="Foto hero Beranda" folder="halaman" />
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <label class="admin-label">Label kecil section Layanan</label>
          <input v-model="form.home.layananEyebrow" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul section Layanan</label>
          <input v-model="form.home.layananTitle" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Label kecil section Menu</label>
          <input v-model="form.home.menuEyebrow" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul section Menu</label>
          <input v-model="form.home.menuTitle" type="text" class="admin-input" />
        </div>
      </div>
    </section>

    <!-- Layanan -->
    <section class="admin-card space-y-5">
      <h2 class="font-display text-2xl font-bold text-loam"><i class="fa-solid fa-bell-concierge mr-2 text-moss"></i>Halaman Layanan</h2>
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <label class="admin-label">Label kecil atas</label>
          <input v-model="form.layanan.eyebrow" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul besar</label>
          <input v-model="form.layanan.judul" type="text" class="admin-input" />
        </div>
      </div>
      <div>
        <label class="admin-label">Deskripsi</label>
        <textarea v-model="form.layanan.deskripsi" rows="3" class="admin-textarea"></textarea>
      </div>
      <ImageUpload v-model="form.layanan.termasukImage" label="Foto section “Yang selalu termasuk”" folder="halaman" />
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <label class="admin-label">Label kecil “Yang selalu termasuk”</label>
          <input v-model="form.layanan.termasukEyebrow" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul “Yang selalu termasuk”</label>
          <input v-model="form.layanan.termasukTitle" type="text" class="admin-input" />
        </div>
      </div>

      <div class="space-y-3">
        <div class="flex items-center justify-between gap-3">
          <h3 class="font-display text-lg font-bold text-loam">Daftar “Yang selalu termasuk”</h3>
          <button type="button" class="admin-btn-soft" @click="form.layanan.termasuk.push({ ikon: 'fa-solid fa-check', judul: '', deskripsi: '' })">
            <i class="fa-solid fa-plus"></i> Tambah poin
          </button>
        </div>
        <article v-for="(item, i) in form.layanan.termasuk" :key="i" class="rounded-3xl border border-timber/60 bg-white/40 p-4 space-y-3">
          <div class="flex items-center justify-between">
            <strong class="text-sm text-loam">Poin {{ i + 1 }}</strong>
            <button type="button" class="admin-icon-btn danger" title="Hapus poin" @click="form.layanan.termasuk.splice(i, 1)">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <input v-model="item.judul" type="text" placeholder="Judul poin" class="admin-input" />
            <input v-model="item.ikon" type="text" placeholder="fa-solid fa-…" class="admin-input" />
          </div>
          <textarea v-model="item.deskripsi" rows="2" placeholder="Deskripsi poin…" class="admin-textarea"></textarea>
        </article>
      </div>
    </section>

    <!-- Paket / Galeri / Pemesanan -->
    <section v-for="hal in halamanSederhana" :key="hal.key" class="admin-card space-y-5">
      <h2 class="font-display text-2xl font-bold text-loam"><i :class="hal.ikon + ' mr-2 text-moss'"></i>{{ hal.label }}</h2>
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <label class="admin-label">Label kecil atas</label>
          <input v-model="form[hal.key].eyebrow" type="text" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Judul besar</label>
          <input v-model="form[hal.key].judul" type="text" class="admin-input" />
        </div>
      </div>
      <div>
        <label class="admin-label">Deskripsi</label>
        <textarea v-model="form[hal.key].deskripsi" rows="3" class="admin-textarea"></textarea>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import ImageUpload from '@/components/admin/ImageUpload.vue'
import { clone } from '@/components/admin/adminHelpers.js'
import { useContentStore, DEFAULT_PAGES } from '@/stores/content.js'

const content = useContentStore()
const form = reactive(clone(DEFAULT_PAGES))
const menyimpan = ref(false)
const pesan = ref('')
const error = ref('')

const halamanSederhana = [
  { key: 'paket', label: 'Halaman Paket Menu', ikon: 'fa-solid fa-book-open' },
  { key: 'galeri', label: 'Halaman Galeri', ikon: 'fa-solid fa-images' },
  { key: 'pemesanan', label: 'Halaman Pemesanan', ikon: 'fa-solid fa-clipboard-list' },
]

function muat() {
  const bersih = clone(DEFAULT_PAGES)
  for (const key of Object.keys(bersih)) {
    Object.assign(form[key], clone(content.pages[key] ?? {}))
    if (!Array.isArray(form[key].termasuk)) form[key].termasuk = clone(DEFAULT_PAGES[key]?.termasuk ?? [])
  }
}

onMounted(async () => {
  await content.loadContent()
  muat()
})

async function simpan() {
  pesan.value = ''
  error.value = ''
  menyimpan.value = true
  try {
    await content.saveSection('pages', clone(form))
    pesan.value = 'Teks halaman tersimpan dan langsung tayang.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan teks halaman.'
  } finally {
    menyimpan.value = false
  }
}
</script>
