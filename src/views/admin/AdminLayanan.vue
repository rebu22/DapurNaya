<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Jenis layanan</p>
        <h1 class="font-display mt-2 text-4xl font-bold text-loam">Layanan</h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
          Kartu layanan tampil di Beranda (3 pertama) dan halaman Layanan (semua). Ikon memakai kelas Font Awesome, contoh: <code class="rounded bg-stone px-1.5 py-0.5 text-xs">fa-solid fa-briefcase</code>
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" class="admin-btn-soft" @click="tambah"><i class="fa-solid fa-plus"></i> Tambah layanan</button>
        <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpan">
          <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan layanan' }}
        </button>
      </div>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <article v-for="(item, i) in daftar" :key="i" class="admin-card space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-display text-lg font-bold text-loam">
          <span class="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-clay text-xs font-bold text-white">{{ i + 1 }}</span>
          {{ item.judul || 'Tanpa judul' }}
        </h2>
        <div class="flex gap-2">
          <button type="button" class="admin-icon-btn" :disabled="i === 0" title="Naik" @click="pindah(daftar, i, -1)"><i class="fa-solid fa-arrow-up"></i></button>
          <button type="button" class="admin-icon-btn" :disabled="i === daftar.length - 1" title="Turun" @click="pindah(daftar, i, 1)"><i class="fa-solid fa-arrow-down"></i></button>
          <button type="button" class="admin-icon-btn danger" title="Hapus permanen" @click="hapus(i)"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="admin-label">Judul layanan</label>
          <input v-model="item.judul" type="text" placeholder="cth. Kantor & Rapat" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Ikon (Font Awesome)</label>
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-moss/10 text-moss"><i :class="item.ikon || 'fa-solid fa-circle'"></i></span>
            <input v-model="item.ikon" type="text" placeholder="fa-solid fa-briefcase" class="admin-input" />
          </div>
        </div>
      </div>

      <div>
        <label class="admin-label">Deskripsi</label>
        <textarea v-model="item.deskripsi" rows="3" class="admin-textarea"></textarea>
      </div>

      <div>
        <label class="admin-label">Poin-poin (satu per baris)</label>
        <textarea v-model="item.poinText" rows="3" class="admin-textarea" placeholder="Nasi box & snack box&#10;Coffee break&#10;Faktur perusahaan"></textarea>
      </div>
    </article>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { clone, linesToArray, arrayToLines, pindah } from '@/components/admin/adminHelpers.js'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const daftar = ref([])
const menyimpan = ref(false)
const pesan = ref('')
const error = ref('')

function muat() {
  daftar.value = clone(content.layanan).map((l) => ({ ...l, poinText: arrayToLines(l.poin) }))
}

onMounted(async () => {
  await content.loadContent()
  muat()
})

function tambah() {
  daftar.value.push({ ikon: 'fa-solid fa-utensils', judul: '', deskripsi: '', poin: [], poinText: '' })
}

function hapus(i) {
  if (!confirm(`Hapus layanan "${daftar.value[i].judul || 'ini'}" secara permanen?`)) return
  daftar.value = daftar.value.filter((_, idx) => idx !== i)
}

async function simpan() {
  pesan.value = ''
  error.value = ''
  menyimpan.value = true
  try {
    const bersih = clone(daftar.value)
      .map(({ poinText, ...l }) => ({
        ikon: l.ikon?.trim() || 'fa-solid fa-utensils',
        judul: l.judul?.trim() || '',
        deskripsi: l.deskripsi?.trim() || '',
        poin: linesToArray(poinText),
      }))
      .filter((l) => l.judul)
    await content.saveSection('layanan', bersih)
    muat()
    pesan.value = 'Layanan tersimpan dan langsung tayang.'
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan.'
  } finally {
    menyimpan.value = false
  }
}
</script>
