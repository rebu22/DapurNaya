<template>
  <div class="space-y-8">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Harga & menu</p>
        <h1 class="font-display mt-2 text-4xl font-bold text-loam">Paket & Menu Andalan</h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
          Ubah nama, harga, foto, dan isi paket di sini. Klik <strong>Simpan</strong> dan website langsung berubah — tidak perlu deploy.
        </p>
      </div>
      <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpanSemua">
        <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan semua' }}
      </button>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <PaketEditorList
      v-model="paketList"
      title="Semua paket (halaman Paket Menu)"
      description="Paket-paket ini tampil di /paket dan di pilihan form pemesanan."
      singular="Paket"
      folder="paket"
    />

    <PaketEditorList
      v-model="andalanList"
      title="Menu andalan (di Beranda)"
      description="Tiga kartu teratas di halaman Beranda. Ingin sama dengan paket di atas? Samakan isinya di sini."
      singular="Menu"
      folder="menu-andalan"
    />

    <div class="flex justify-end">
      <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpanSemua">
        <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan semua' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import PaketEditorList from '@/components/admin/PaketEditorList.vue'
import { clone, linesToArray, arrayToLines } from '@/components/admin/adminHelpers.js'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const paketList = ref([])
const andalanList = ref([])
const menyimpan = ref(false)
const pesan = ref('')
const error = ref('')

const siapkan = (list) =>
  clone(list).map((p) => ({ kategori: '', ...p, isiText: arrayToLines(p.isi) }))

function muatDariStore() {
  paketList.value = siapkan(content.paketMenu)
  andalanList.value = siapkan(content.menuAndalan)
}

onMounted(async () => {
  await content.loadContent()
  muatDariStore()
})

const bersihkan = (list) =>
  clone(list).map(({ isiText, ...p }) => ({
    ...p,
    nama: p.nama?.trim() || '',
    harga: Number(p.harga) || 0,
    satuan: p.satuan?.trim() || 'box',
    tag: p.tag?.trim() || '',
    deskripsi: p.deskripsi?.trim() || '',
    gambar: p.gambar?.trim() || '',
    kategori: p.kategori?.trim() || '',
    isi: linesToArray(isiText),
  })).filter((p) => p.nama)

async function simpanSemua() {
  pesan.value = ''
  error.value = ''
  menyimpan.value = true
  try {
    await content.saveSection('paketMenu', bersihkan(paketList.value))
    await content.saveSection('menuAndalan', bersihkan(andalanList.value))
    muatDariStore()
    pesan.value = 'Tersimpan! Harga dan menu di website sudah diperbarui.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan. Coba lagi.'
  } finally {
    menyimpan.value = false
  }
}
</script>
