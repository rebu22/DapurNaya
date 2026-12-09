<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 class="font-display text-2xl font-bold text-loam">{{ title }}</h2>
        <p v-if="description" class="mt-1 text-sm text-bark">{{ description }}</p>
      </div>
      <button type="button" class="admin-btn-soft" @click="tambah">
        <i class="fa-solid fa-plus"></i> Tambah {{ singular }}
      </button>
    </div>

    <p v-if="!modelValue.length" class="admin-card text-sm font-semibold text-grass">
      Belum ada {{ singular.toLowerCase() }}. Klik “Tambah” untuk membuat baru.
    </p>

    <article v-for="(item, i) in modelValue" :key="i" class="admin-card space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-display text-lg font-bold text-loam">
          <span class="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-clay text-xs font-bold text-white">{{ i + 1 }}</span>
          {{ item.nama || 'Tanpa nama' }}
        </h3>
        <div class="flex gap-2">
          <button type="button" class="admin-icon-btn" :disabled="i === 0" title="Naik" @click="pindah(modelValue, i, -1)">
            <i class="fa-solid fa-arrow-up"></i>
          </button>
          <button type="button" class="admin-icon-btn" :disabled="i === modelValue.length - 1" title="Turun" @click="pindah(modelValue, i, 1)">
            <i class="fa-solid fa-arrow-down"></i>
          </button>
          <button type="button" class="admin-icon-btn danger" title="Hapus permanen" @click="hapus(i)">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="admin-label">Nama paket</label>
          <input v-model="item.nama" type="text" placeholder="cth. Nasi Box Klasik" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Harga (Rp, angka saja)</label>
          <input v-model.number="item.harga" type="number" min="0" step="500" placeholder="25000" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Satuan</label>
          <input v-model="item.satuan" type="text" placeholder="box / pax / porsi" class="admin-input" />
        </div>
        <div>
          <label class="admin-label">Label kecil (tag)</label>
          <input v-model="item.tag" type="text" placeholder="cth. Paling laris" class="admin-input" />
        </div>
        <div class="sm:col-span-2">
          <label class="admin-label">Kategori filter di halaman Paket</label>
          <select v-model="item.kategori" class="admin-select">
            <option value="">Otomatis (dari nama/satuan)</option>
            <option value="Box">Box</option>
            <option value="Prasmanan">Prasmanan</option>
            <option value="Syukuran">Syukuran</option>
            <option value="Langganan">Langganan</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <div>
        <label class="admin-label">Deskripsi</label>
        <textarea v-model="item.deskripsi" rows="3" class="admin-textarea" placeholder="Jelaskan isi paketnya…"></textarea>
      </div>

      <ImageUpload v-model="item.gambar" label="Foto paket" :folder="folder" />

      <div>
        <label class="admin-label">Isi paket (satu item per baris)</label>
        <textarea v-model="item.isiText" rows="4" class="admin-textarea" placeholder="Nasi putih pulen&#10;Ayam goreng lengkuas&#10;Sambal + lalapan"></textarea>
      </div>
    </article>
  </section>
</template>

<script setup>
import ImageUpload from './ImageUpload.vue'
import { pindah } from './adminHelpers.js'
import { removeStorageImage } from '@/lib/supabase'

const props = defineProps({
  modelValue: { type: Array, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  singular: { type: String, default: 'Paket' },
  folder: { type: String, default: 'paket' },
})
const emit = defineEmits(['update:modelValue'])

function tambah() {
  emit('update:modelValue', [
    ...props.modelValue,
    { nama: '', harga: 0, satuan: 'box', tag: '', deskripsi: '', gambar: '', kategori: '', isi: [], isiText: '' },
  ])
}

async function hapus(i) {
  const item = props.modelValue[i]
  if (!confirm(`Hapus "${item.nama || 'paket ini'}" secara permanen? Tindakan ini tidak bisa dibatalkan.`)) return
  const baru = props.modelValue.filter((_, idx) => idx !== i)
  emit('update:modelValue', baru)
  // Bersihkan fotonya dari storage bila foto upload-an kita sendiri.
  removeStorageImage(item.gambar).catch(() => {})
}
</script>
