<template>
  <div>
    <PageHero
      :eyebrow="content.pages.pemesanan.eyebrow"
      ikon="fa-solid fa-clipboard-list"
      :judul="content.pages.pemesanan.judul"
      :deskripsi="content.pages.pemesanan.deskripsi"
    >
      <template #blob>
        <div class="blob-a absolute -left-20 top-10 h-80 w-80 bg-sand/50 blur-3xl"></div>
        <div class="blob-b absolute -right-20 top-48 h-80 w-80 bg-clay/15 blur-3xl"></div>
      </template>
      <template #aksi>
        <a
          href="#kalkulator-dp"
          class="inline-flex items-center gap-2 rounded-full border-2 border-moss bg-white/80 px-6 py-3 text-sm font-bold text-moss shadow-soft transition-all duration-300 hover:bg-moss hover:text-mist active:scale-95"
        >
          <i class="fa-solid fa-calculator" aria-hidden="true"></i>
          Simulasi Kalkulator DP 30%
          <i class="fa-solid fa-arrow-down text-xs" aria-hidden="true"></i>
        </a>
      </template>
    </PageHero>

    <section class="mx-auto grid max-w-6xl gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-5 lg:px-8">
      <!-- Form -->
      <form @submit.prevent="kirimKeWa" class="card-radius-1 border border-timber/50 bg-cream p-7 shadow-soft md:p-9 lg:col-span-3" novalidate>
        <h2 class="font-display text-2xl font-bold text-loam">Detail acara</h2>
        <p class="mt-1 text-sm text-grass">Kolom bertanda * wajib diisi.</p>

        <div class="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label for="nama" class="mb-1.5 block text-sm font-extrabold text-loam">Nama *</label>
            <input id="nama" v-model="form.nama" type="text" required placeholder="cth. Ratna Wijaya"
              :aria-invalid="Boolean(errors.nama)"
              :aria-describedby="errors.nama ? 'err-nama' : undefined"
              @input="periksaField('nama')"
              :class="errors.nama ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full rounded-full border bg-white/50 px-5 text-sm outline-none transition-all placeholder:text-grass/70 focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2" />
            <p v-if="errors.nama" id="err-nama" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.nama }}
            </p>
          </div>
          <div>
            <label for="telepon" class="mb-1.5 block text-sm font-extrabold text-loam">No. WhatsApp *</label>
            <input id="telepon" v-model="form.telepon" type="tel" required placeholder="cth. 0812xxxx"
              :aria-invalid="Boolean(errors.telepon)"
              :aria-describedby="errors.telepon ? 'err-telepon' : undefined"
              @input="periksaField('telepon')"
              :class="errors.telepon ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full rounded-full border bg-white/50 px-5 text-sm outline-none transition-all placeholder:text-grass/70 focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2" />
            <p v-if="errors.telepon" id="err-telepon" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.telepon }}
            </p>
          </div>
          <div>
            <label for="jenis" class="mb-1.5 block text-sm font-extrabold text-loam">Jenis acara *</label>
            <select id="jenis" v-model="form.jenis" required
              :aria-invalid="Boolean(errors.jenis)"
              :aria-describedby="errors.jenis ? 'err-jenis' : undefined"
              @change="periksaField('jenis')"
              :class="errors.jenis ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full appearance-none rounded-full border bg-white/50 px-5 text-sm font-semibold outline-none transition-all focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2">
              <option value="" disabled>Pilih jenis acara</option>
              <option v-for="j in jenisAcara" :key="j" :value="j">{{ j }}</option>
            </select>
            <p v-if="errors.jenis" id="err-jenis" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.jenis }}
            </p>
          </div>
          <div>
            <label for="tanggal" class="mb-1.5 block text-sm font-extrabold text-loam">Tanggal acara *</label>
            <input id="tanggal" v-model="form.tanggal" type="date" required :min="hariIni"
              :aria-invalid="Boolean(errors.tanggal)"
              :aria-describedby="errors.tanggal ? 'err-tanggal' : undefined"
              @input="periksaField('tanggal')"
              @change="periksaField('tanggal')"
              :class="errors.tanggal ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full rounded-full border bg-white/50 px-5 text-sm outline-none transition-all focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2" />
            <p v-if="errors.tanggal" id="err-tanggal" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.tanggal }}
            </p>
          </div>
          <div>
            <label for="paket" class="mb-1.5 block text-sm font-extrabold text-loam">Paket yang diminati *</label>
            <select id="paket" v-model="form.paket" required
              :aria-invalid="Boolean(errors.paket)"
              :aria-describedby="errors.paket ? 'err-paket' : undefined"
              @change="periksaField('paket')"
              :class="errors.paket ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full appearance-none rounded-full border bg-white/50 px-5 text-sm font-semibold outline-none transition-all focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2">
              <option value="" disabled>Pilih paket</option>
              <option v-for="(p, pi) in content.paketMenu" :key="pi" :value="p.nama">{{ p.nama }} — {{ rupiah(p.harga) }}/{{ p.satuan }}</option>
            </select>
            <p v-if="errors.paket" id="err-paket" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.paket }}
            </p>
          </div>
          <div>
            <label for="porsi" class="mb-1.5 block text-sm font-extrabold text-loam">Jumlah porsi / box *</label>
            <input id="porsi" v-model.number="form.porsi" type="number" required min="10" step="10" placeholder="cth. 200"
              :aria-invalid="Boolean(errors.porsi)"
              :aria-describedby="errors.porsi ? 'err-porsi' : undefined"
              @input="periksaField('porsi')"
              :class="errors.porsi ? 'border-sienna ring-1 ring-sienna/30' : 'border-timber'"
              class="h-12 w-full rounded-full border bg-white/50 px-5 text-sm outline-none transition-all placeholder:text-grass/70 focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2" />
            <p v-if="errors.porsi" id="err-porsi" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-sienna">
              <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>{{ errors.porsi }}
            </p>
          </div>
          <div class="sm:col-span-2">
            <label for="catatan" class="mb-1.5 block text-sm font-extrabold text-loam">Catatan tambahan</label>
            <textarea id="catatan" v-model="form.catatan" rows="3" placeholder="cth. 20 porsi vegetarian, antar jam 9 pagi ke Gedung Sleman…"
              class="w-full rounded-[1.5rem] border border-timber bg-white/50 px-5 py-4 text-sm outline-none transition-all placeholder:text-grass/70 focus-visible:ring-2 focus-visible:ring-moss/30 focus-visible:ring-offset-2"></textarea>
          </div>
        </div>

        <p v-if="formError" class="mt-4 rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ formError }}</p>

        <button type="submit"
          class="mt-6 w-full rounded-full bg-moss px-8 py-4 text-base font-bold text-mist shadow-soft transition-all duration-300 hover:scale-[1.02] hover:shadow-lift active:scale-95">
          <i class="fa-brands fa-whatsapp mr-2"></i>Kirim Pesanan via WhatsApp
        </button>
        <p class="mt-3 text-center text-xs text-grass">Terkirim ke {{ content.waDisplay }} · balasan di jam kerja maks. 3 jam</p>
      </form>

      <!-- Estimasi + kontak -->
      <aside class="space-y-6 lg:col-span-2">
        <div id="kalkulator-dp" class="card-radius-3 scroll-mt-28 border border-timber/50 bg-moss p-8 text-mist shadow-float">
          <p class="text-xs font-extrabold uppercase tracking-[0.2em] text-sand">Simulasi Kalkulator DP 30%</p>
          <p class="font-display mt-3 text-4xl font-bold">{{ rupiah(estimasi) }}</p>
          <p class="mt-1 text-sm text-mist/80">{{ ringkasanEstimasi }}</p>
          <div class="mt-5 border-t border-white/15 pt-5 text-sm">
            <p class="flex justify-between py-1"><span class="text-mist/75">DP kunci tanggal (30%)</span><strong>{{ rupiah(dp) }}</strong></p>
            <p class="flex justify-between py-1"><span class="text-mist/75">Pelunasan H-3</span><strong>{{ rupiah(estimasi - dp) }}</strong></p>
          </div>
          <p class="mt-4 text-xs leading-relaxed text-mist/70">Estimasi kotor sebelum ongkir & tambah stall. Harga final kami kunci di surat penawaran resmi.</p>
        </div>
        <div class="card-radius-4 border border-timber/50 bg-cream p-8 shadow-soft">
          <h3 class="font-display text-xl font-bold text-loam">Lebih suka langsung ngobrol?</h3>
          <ul class="mt-4 space-y-3 text-sm font-semibold text-bark">
            <li><i class="fa-brands fa-whatsapp mr-2 text-moss"></i>{{ content.waDisplay }} (chat only, fast respon)</li>
            <li><i class="fa-solid fa-location-dot mr-2 text-clay"></i>{{ content.kontak.alamat }}</li>
            <li><i class="fa-solid fa-clock mr-2 text-clay"></i>{{ content.kontak.jamOperasional }}</li>
          </ul>
        </div>
      </aside>
    </section>

    <section class="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">Masih bingung?</p>
        <h2 class="font-display mt-3 text-4xl font-bold text-loam">Jawaban singkatnya ada di sini.</h2>
      </div>
      <FaqAccordion :daftar="content.faq" class="mt-10" />
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { rupiah } from '@/data/catering.js'
import { useContentStore } from '@/stores/content.js'

const content = useContentStore()

const jenisAcara = ['Hajatan / Syukuran', 'Kantor / Rapat', 'Ulang Tahun / Arisan', 'Aqiqah', 'Harian / Rantangan', 'Lainnya']
const hariIni = new Date().toISOString().split('T')[0]

const form = reactive({
  nama: '',
  telepon: '',
  jenis: '',
  tanggal: '',
  paket: '',
  porsi: null,
  catatan: '',
})
const errors = reactive({})
const formError = ref('')

const paketDipilih = computed(() => content.paketMenu.find((p) => p.nama === form.paket))
const estimasi = computed(() =>
  paketDipilih.value && Number(form.porsi) > 0
    ? paketDipilih.value.harga * Number(form.porsi)
    : 0,
)
const dp = computed(() => Math.round(estimasi.value * 0.3))
const ringkasanEstimasi = computed(() =>
  paketDipilih.value && Number(form.porsi) > 0
    ? `${Number(form.porsi).toLocaleString('id-ID')} × ${paketDipilih.value.nama}`
    : 'Pilih paket & isi jumlah porsi',
)

const tanggalBagus = (str) =>
  new Date(str + 'T00:00:00').toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

const aturanValidasi = {
  nama: () => (form.nama.trim().length < 3 ? 'Nama wajib diisi minimal 3 huruf.' : ''),
  telepon: () => (!/^[0-9+ ]{9,16}$/.test(form.telepon.trim()) ? 'Nomor WhatsApp wajib diisi 9–16 digit angka.' : ''),
  jenis: () => (!form.jenis ? 'Pilih salah satu jenis acara.' : ''),
  tanggal: () => {
    if (!form.tanggal) return 'Pilih tanggal acara.'
    if (form.tanggal < hariIni) return 'Tanggal acara tidak boleh di masa lalu.'
    return ''
  },
  paket: () => (!form.paket ? 'Pilih salah satu paket catering.' : ''),
  porsi: () => (!Number(form.porsi) || Number(form.porsi) < 10 ? 'Jumlah porsi minimal 10.' : ''),
}

const periksaField = (field) => {
  if (!errors[field] && !formError.value) return
  const pesan = aturanValidasi[field]?.() || ''
  if (pesan) errors[field] = pesan
  else delete errors[field]

  if (Object.keys(errors).length === 0) {
    formError.value = ''
  }
}

const validasi = () => {
  Object.keys(errors).forEach((k) => delete errors[k])
  for (const field of Object.keys(aturanValidasi)) {
    const pesan = aturanValidasi[field]()
    if (pesan) errors[field] = pesan
  }
  return Object.keys(errors).length === 0
}

const kirimKeWa = () => {
  formError.value = ''
  if (!validasi()) {
    formError.value = 'Ada yang belum lengkap — cek kolom bertanda merah di atas.'
    return
  }
  const pesan = [
    'Halo DapurNaya! Saya mau memesan catering.',
    '',
    `Nama: ${form.nama.trim()}`,
    `Jenis acara: ${form.jenis}`,
    `Tanggal: ${tanggalBagus(form.tanggal)}`,
    `Paket: ${form.paket} (${rupiah(paketDipilih.value.harga)}/${paketDipilih.value.satuan})`,
    `Jumlah: ${Number(form.porsi).toLocaleString('id-ID')} porsi`,
    `Estimasi: ${rupiah(estimasi.value)}`,
    form.catatan.trim() ? `Catatan: ${form.catatan.trim()}` : null,
  ].filter(Boolean).join('\n')
  window.open(content.waLink(pesan), '_blank')
}
</script>
