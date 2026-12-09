<template>
  <div class="space-y-10">
    <div>
      <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Tanya jawab & cara pesan</p>
      <h1 class="font-display mt-2 text-4xl font-bold text-loam">FAQ & Langkah Pemesanan</h1>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <!-- FAQ -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <h2 class="font-display text-2xl font-bold text-loam">Pertanyaan yang sering ditanyakan (FAQ)</h2>
        <div class="flex gap-2">
          <button type="button" class="admin-btn-soft" @click="tambahFaq"><i class="fa-solid fa-plus"></i> Tambah FAQ</button>
          <button type="button" class="admin-btn-primary" :disabled="menyimpanFaq" @click="simpanFaq">
            <i class="fa-solid fa-floppy-disk"></i> {{ menyimpanFaq ? 'Menyimpan…' : 'Simpan FAQ' }}
          </button>
        </div>
      </div>

      <article v-for="(item, i) in faqList" :key="i" class="admin-card space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-display text-lg font-bold text-loam">FAQ {{ i + 1 }}</h3>
          <div class="flex gap-2">
            <button type="button" class="admin-icon-btn" :disabled="i === 0" title="Naik" @click="pindah(faqList, i, -1)"><i class="fa-solid fa-arrow-up"></i></button>
            <button type="button" class="admin-icon-btn" :disabled="i === faqList.length - 1" title="Turun" @click="pindah(faqList, i, 1)"><i class="fa-solid fa-arrow-down"></i></button>
            <button type="button" class="admin-icon-btn danger" title="Hapus permanen" @click="hapus(faqList, i)"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div>
          <label class="admin-label">Pertanyaan</label>
          <input v-model="item.tanya" type="text" class="admin-input" placeholder="cth. Berapa hari sebelumnya harus memesan?" />
        </div>
        <div>
          <label class="admin-label">Jawaban</label>
          <textarea v-model="item.jawab" rows="3" class="admin-textarea"></textarea>
        </div>
      </article>
    </section>

    <!-- Langkah pemesanan -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <h2 class="font-display text-2xl font-bold text-loam">Langkah cara memesan</h2>
        <div class="flex gap-2">
          <button type="button" class="admin-btn-soft" @click="tambahLangkah"><i class="fa-solid fa-plus"></i> Tambah langkah</button>
          <button type="button" class="admin-btn-primary" :disabled="menyimpanLangkah" @click="simpanLangkah">
            <i class="fa-solid fa-floppy-disk"></i> {{ menyimpanLangkah ? 'Menyimpan…' : 'Simpan langkah' }}
          </button>
        </div>
      </div>

      <article v-for="(item, i) in langkahList" :key="i" class="admin-card space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-display text-lg font-bold text-loam">Langkah {{ i + 1 }}</h3>
          <div class="flex gap-2">
            <button type="button" class="admin-icon-btn" :disabled="i === 0" title="Naik" @click="pindah(langkahList, i, -1)"><i class="fa-solid fa-arrow-up"></i></button>
            <button type="button" class="admin-icon-btn" :disabled="i === langkahList.length - 1" title="Turun" @click="pindah(langkahList, i, 1)"><i class="fa-solid fa-arrow-down"></i></button>
            <button type="button" class="admin-icon-btn danger" title="Hapus permanen" @click="hapus(langkahList, i)"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="admin-label">Judul langkah</label>
            <input v-model="item.judul" type="text" class="admin-input" placeholder="cth. Ceritakan acaramu" />
          </div>
          <div>
            <label class="admin-label">Ikon (Font Awesome)</label>
            <input v-model="item.ikon" type="text" class="admin-input" placeholder="fa-solid fa-comments" />
          </div>
        </div>
        <div>
          <label class="admin-label">Deskripsi</label>
          <textarea v-model="item.deskripsi" rows="2" class="admin-textarea"></textarea>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { clone, pindah } from '@/components/admin/adminHelpers.js'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const faqList = ref([])
const langkahList = ref([])
const menyimpanFaq = ref(false)
const menyimpanLangkah = ref(false)
const pesan = ref('')
const error = ref('')

function muat() {
  faqList.value = clone(content.faq)
  langkahList.value = clone(content.langkahPesan)
}

onMounted(async () => {
  await content.loadContent()
  muat()
})

function tambahFaq() {
  faqList.value.push({ tanya: '', jawab: '' })
}
function tambahLangkah() {
  langkahList.value.push({ ikon: 'fa-solid fa-utensils', judul: '', deskripsi: '' })
}
function hapus(list, i) {
  if (!confirm('Hapus item ini secara permanen?')) return
  list.splice(i, 1)
}

async function simpanFaq() {
  pesan.value = ''
  error.value = ''
  menyimpanFaq.value = true
  try {
    const bersih = clone(faqList.value)
      .map((f) => ({ tanya: f.tanya?.trim() || '', jawab: f.jawab?.trim() || '' }))
      .filter((f) => f.tanya)
    await content.saveSection('faq', bersih)
    muat()
    pesan.value = 'FAQ tersimpan dan langsung tayang di halaman Pemesanan.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan FAQ.'
  } finally {
    menyimpanFaq.value = false
  }
}

async function simpanLangkah() {
  pesan.value = ''
  error.value = ''
  menyimpanLangkah.value = true
  try {
    const bersih = clone(langkahList.value)
      .map((l) => ({
        ikon: l.ikon?.trim() || 'fa-solid fa-utensils',
        judul: l.judul?.trim() || '',
        deskripsi: l.deskripsi?.trim() || '',
      }))
      .filter((l) => l.judul)
    await content.saveSection('langkahPesan', bersih)
    muat()
    pesan.value = 'Langkah pemesanan tersimpan.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan langkah.'
  } finally {
    menyimpanLangkah.value = false
  }
}
</script>
