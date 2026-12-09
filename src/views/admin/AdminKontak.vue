<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Info dapur</p>
        <h1 class="font-display mt-2 text-4xl font-bold text-loam">Kontak & Sosial Media</h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-bark">
          Nomor WhatsApp di sini dipakai untuk semua tombol chat dan form pemesanan di website. Alamat dan jam tampil di footer dan halaman Pemesanan.
        </p>
      </div>
      <button type="button" class="admin-btn-primary" :disabled="menyimpan" @click="simpan">
        <i class="fa-solid fa-floppy-disk"></i> {{ menyimpan ? 'Menyimpan…' : 'Simpan kontak' }}
      </button>
    </div>

    <p v-if="pesan" class="rounded-2xl bg-moss/10 px-5 py-3 text-sm font-bold text-moss">{{ pesan }}</p>
    <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>

    <form class="admin-card space-y-5" @submit.prevent="simpan">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="admin-label" for="wa">Nomor WhatsApp (tanpa +, awalan 62)</label>
          <input id="wa" v-model="form.waNumber" type="tel" inputmode="numeric" placeholder="62812xxxxxxx" class="admin-input" />
          <p class="mt-1 text-xs text-grass">Kalau diisi 08…, akan otomatis diubah ke 62… saat disimpan.</p>
        </div>
        <div>
          <label class="admin-label" for="jam">Jam operasional</label>
          <input id="jam" v-model="form.jamOperasional" type="text" placeholder="Buka setiap hari, menyesuaikan pesanan" class="admin-input" />
        </div>
      </div>

      <div>
        <label class="admin-label" for="alamat">Alamat dapur</label>
        <input id="alamat" v-model="form.alamat" type="text" placeholder="Jl. …" class="admin-input" />
      </div>

      <div>
        <label class="admin-label" for="deskripsi">Deskripsi di footer</label>
        <textarea id="deskripsi" v-model="form.deskripsiFooter" rows="3" class="admin-textarea"></textarea>
      </div>

      <div class="grid gap-5 sm:grid-cols-3">
        <div>
          <label class="admin-label" for="ig"><i class="fa-brands fa-instagram mr-1 text-clay"></i>Instagram (URL)</label>
          <input id="ig" v-model="form.instagram" type="url" placeholder="https://instagram.com/…" class="admin-input" />
        </div>
        <div>
          <label class="admin-label" for="fb"><i class="fa-brands fa-facebook-f mr-1 text-clay"></i>Facebook (URL)</label>
          <input id="fb" v-model="form.facebook" type="url" placeholder="https://facebook.com/…" class="admin-input" />
        </div>
        <div>
          <label class="admin-label" for="tt"><i class="fa-brands fa-tiktok mr-1 text-clay"></i>TikTok (URL)</label>
          <input id="tt" v-model="form.tiktok" type="url" placeholder="https://tiktok.com/@…" class="admin-input" />
        </div>
      </div>
      <p class="text-xs text-grass">Kosongkan kolom sosial media kalau tidak ingin ditampilkan di footer.</p>
    </form>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { clone } from '@/components/admin/adminHelpers.js'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()
const form = reactive({
  waNumber: '',
  alamat: '',
  jamOperasional: '',
  deskripsiFooter: '',
  instagram: '',
  facebook: '',
  tiktok: '',
})
const menyimpan = ref(false)
const pesan = ref('')
const error = ref('')

function muat() {
  Object.assign(form, clone(content.kontak))
}

onMounted(async () => {
  await content.loadContent()
  muat()
})

function normalisasiWa(nomor) {
  const angka = String(nomor || '').replace(/\D/g, '')
  if (angka.startsWith('62')) return angka
  if (angka.startsWith('0')) return '62' + angka.slice(1)
  return angka
}

async function simpan() {
  pesan.value = ''
  error.value = ''
  const wa = normalisasiWa(form.waNumber)
  if (!/^62\d{8,13}$/.test(wa)) {
    error.value = 'Nomor WhatsApp tidak valid. Gunakan awalan 62, contoh 6282253044857.'
    return
  }
  menyimpan.value = true
  try {
    await content.saveSection('kontak', {
      waNumber: wa,
      alamat: form.alamat?.trim() || '',
      jamOperasional: form.jamOperasional?.trim() || '',
      deskripsiFooter: form.deskripsiFooter?.trim() || '',
      instagram: form.instagram?.trim() || '',
      facebook: form.facebook?.trim() || '',
      tiktok: form.tiktok?.trim() || '',
    })
    muat()
    pesan.value = `Kontak tersimpan. Semua tombol WhatsApp sekarang ke ${content.waDisplay}.`
  } catch (e) {
    error.value = e?.message || 'Gagal menyimpan kontak.'
  } finally {
    menyimpan.value = false
  }
}
</script>
