<template>
  <div class="space-y-6">
    <div>
      <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Monitoring konten</p>
      <h1 class="font-display mt-2 text-4xl font-bold text-loam">Ringkasan DapurNaya</h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
        Semua yang kamu ubah di sini langsung tayang di website setelah disimpan. Tidak perlu ngoding, tidak perlu deploy ulang.
      </p>
    </div>

    <!-- Status database -->
    <div class="admin-card" :class="content.isSeeded ? '' : '!border-clay/60 bg-sand/20'">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 class="font-display text-xl font-bold text-loam">
            <i class="fa-solid fa-database mr-2 text-moss"></i>
            {{ content.isSeeded ? 'Konten sudah tersimpan di Supabase' : 'Konten masih dari file bawaan' }}
          </h2>
          <p class="mt-1 text-sm text-bark">
            <template v-if="content.isSeeded">
              Website sedang membaca data dari database. Perubahan dari admin langsung terlihat pengunjung.
            </template>
            <template v-else>
              Sekali klik tombol ini untuk memindahkan isi website saat ini (paket, galeri, layanan, FAQ, kontak, teks) ke Supabase. Setelah itu semua edit dilakukan dari sini.
            </template>
          </p>
          <p v-if="content.error" class="mt-2 text-sm font-bold text-sienna">{{ content.error }}</p>
        </div>
        <button
          v-if="!content.isSeeded"
          type="button"
          class="admin-btn-primary shrink-0"
          :disabled="seeding"
          @click="seed"
        >
          <i class="fa-solid fa-cloud-arrow-up"></i>
          {{ seeding ? 'Mengirim…' : 'Masukkan data ke Supabase' }}
        </button>
        <span v-else class="inline-flex shrink-0 items-center gap-2 rounded-full bg-moss/10 px-4 py-2 text-sm font-bold text-moss">
          <i class="fa-solid fa-circle-check"></i> Terhubung
        </span>
      </div>
      <p v-if="pesan" class="mt-3 text-sm font-bold text-moss">{{ pesan }}</p>
      <p v-if="errorSeed" class="mt-3 text-sm font-bold text-sienna">{{ errorSeed }}</p>
    </div>

    <!-- Kartu jumlah -->
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <RouterLink
        v-for="kartu in kartuRingkasan"
        :key="kartu.path"
        :to="kartu.path"
        class="admin-card transition-all hover:-translate-y-1 hover:shadow-lift"
      >
        <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-moss/10 text-lg text-moss">
          <i :class="kartu.ikon"></i>
        </span>
        <p class="font-display mt-3 text-3xl font-bold text-loam">{{ kartu.jumlah }}</p>
        <p class="text-sm font-bold text-bark">{{ kartu.label }}</p>
        <p class="mt-1 text-xs text-grass">{{ kartu.keterangan }}</p>
      </RouterLink>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Terakhir diperbarui -->
      <section class="admin-card">
        <h2 class="font-display text-xl font-bold text-loam">Terakhir diperbarui</h2>
        <ul class="mt-4 space-y-3 text-sm">
          <li v-for="baris in daftarUpdate" :key="baris.key" class="flex items-center justify-between gap-3 border-b border-timber/50 pb-3 last:border-0 last:pb-0">
            <span class="font-bold text-bark">{{ baris.label }}</span>
            <span class="text-right text-grass">{{ baris.waktu }}</span>
          </li>
          <li v-if="!content.isSeeded" class="font-semibold text-grass">
            Belum ada data di database — website masih memakai data bawaan.
          </li>
        </ul>
      </section>

      <!-- Jalan pintas -->
      <section class="admin-card">
        <h2 class="font-display text-xl font-bold text-loam">Jalan pintas</h2>
        <div class="mt-4 grid gap-3 sm:grid-cols-2">
          <RouterLink v-for="pintasan in pintasanList" :key="pintasan.path" :to="pintasan.path" class="admin-btn-soft justify-start">
            <i :class="pintasan.ikon"></i> {{ pintasan.label }}
          </RouterLink>
          <RouterLink to="/" class="admin-btn-soft justify-start">
            <i class="fa-solid fa-store"></i> Lihat website publik
          </RouterLink>
        </div>
        <p class="mt-4 rounded-2xl bg-stone/50 px-4 py-3 text-xs leading-relaxed text-bark">
          Tips: upload foto galeri langsung dari HP lewat menu Galeri. Foto tersimpan di Supabase Storage, jadi tidak memenuhi folder project.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useContentStore } from '@/stores/content.js'
import { formatTanggal } from '@/components/admin/adminHelpers.js'

const content = useContentStore()
const seeding = ref(false)
const pesan = ref('')
const errorSeed = ref('')

onMounted(() => content.loadContent())

const kartuRingkasan = computed(() => [
  { path: '/admin/paket', ikon: 'fa-solid fa-book-open', jumlah: content.paketMenu.length, label: 'Paket menu', keterangan: `${content.menuAndalan.length} menu andalan di beranda` },
  { path: '/admin/galeri', ikon: 'fa-solid fa-images', jumlah: content.galeri.length, label: 'Foto galeri', keterangan: 'Foto acara pelanggan' },
  { path: '/admin/layanan', ikon: 'fa-solid fa-bell-concierge', jumlah: content.layanan.length, label: 'Layanan', keterangan: 'Jenis layanan catering' },
  { path: '/admin/faq', ikon: 'fa-solid fa-circle-question', jumlah: content.faq.length, label: 'Pertanyaan FAQ', keterangan: `${content.langkahPesan.length} langkah pemesanan` },
])

const labelBagian = {
  layanan: 'Layanan',
  paketMenu: 'Paket menu',
  menuAndalan: 'Menu andalan',
  galeri: 'Galeri',
  faq: 'FAQ',
  langkahPesan: 'Langkah pemesanan',
  kontak: 'Kontak',
  pages: 'Teks halaman',
}

const daftarUpdate = computed(() =>
  Object.entries(labelBagian).map(([key, label]) => ({
    key,
    label,
    waktu: content.updatedAt[key] ? formatTanggal(content.updatedAt[key]) : 'Belum di database',
  })),
)

const pintasanList = [
  { path: '/admin/paket', label: 'Ubah harga / tambah paket', ikon: 'fa-solid fa-tag' },
  { path: '/admin/galeri', label: 'Upload foto baru', ikon: 'fa-solid fa-camera' },
  { path: '/admin/halaman', label: 'Ubah judul & deskripsi', ikon: 'fa-solid fa-pen' },
  { path: '/admin/kontak', label: 'Ganti nomor WhatsApp', ikon: 'fa-brands fa-whatsapp' },
]

async function seed() {
  seeding.value = true
  pesan.value = ''
  errorSeed.value = ''
  try {
    await content.seedToDatabase()
    pesan.value = 'Berhasil! Seluruh isi website sekarang tersimpan di Supabase.'
  } catch (e) {
    errorSeed.value = e?.message || 'Gagal menyimpan ke database.'
  } finally {
    seeding.value = false
  }
}
</script>
