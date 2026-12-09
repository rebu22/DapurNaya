import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'
import {
  WA_NUMBER,
  layanan as fallbackLayanan,
  paketMenu as fallbackPaketMenu,
  galeri as fallbackGaleri,
  faq as fallbackFaq,
  langkahPesan as fallbackLangkah,
} from '@/data/catering.js'
import { menuAndalan as fallbackMenuAndalan } from '@/data/menuAndalan.js'

const clone = (v) => JSON.parse(JSON.stringify(v))

export const DEFAULT_KONTAK = {
  waNumber: WA_NUMBER,
  alamat: 'Jl. Rapak Indah Gg. Jaya Indah No.99A',
  jamOperasional: 'Buka setiap hari, menyesuaikan pesanan',
  deskripsiFooter:
    'Website jualan Ibu kami tercinta yang ditujukan untuk Ibu kami agar memudahkan setiap orang untuk memesan makanan buatan Ibu kami. Semua dimasak di dapur Ibu sendiri.',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  tiktok: 'https://tiktok.com',
}

export const DEFAULT_PAGES = {
  home: {
    heroTitle: 'Hajatan tenang, tamu kenyang, tuan rumah',
    heroAccent: 'tersenyum.',
    heroDesc:
      'DapurNaya merupakan usaha catering milik Ibu kami yang dibuat dengan sepenuh hati untuk kalian pelanggan tercinta kami.',
    heroImage:
      'https://images.unsplash.com/photo-1555244162-803834f70033?w=1000&q=80&auto=format&fit=crop',
    layananEyebrow: 'Layanan kami',
    layananTitle: 'Dari hajatan sampai arisan, semua bisa.',
    menuEyebrow: 'Paling sering dipesan',
    menuTitle: 'Menu-menu yang selalu dipesan.',
  },
  layanan: {
    eyebrow: 'Layanan catering',
    judul: 'Satu dapur untuk semua acaramu.',
    deskripsi:
      'Lima layanan, satu standar: makanan keluar saat masih hangat, meja saji tidak pernah kosong, dan ada koordinator yang bisa kamu hubungi kapan saja.',
    termasukEyebrow: 'Yang selalu termasuk',
    termasukTitle: 'Setiap layanan datang dengan tim, bukan cuma makanan.',
    termasukImage:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&auto=format&fit=crop',
    termasuk: [
      { ikon: 'fa-solid fa-user-tie', judul: 'Koordinator acara', deskripsi: 'Satu nomor yang siaga dari gladi sampai bubar.' },
      { ikon: 'fa-solid fa-temperature-high', judul: 'Jaminan hangat', deskripsi: 'Chafing dish, warmer box, dan jadwal refill per 30 menit.' },
      { ikon: 'fa-solid fa-hand-sparkles', judul: 'Dapur higienis', deskripsi: 'Tim bersertifikat, peralatan food-grade, dan air minum isi ulang.' },
      { ikon: 'fa-solid fa-shield-halved', judul: 'Garansi porsi', deskripsi: 'Kurang 10 porsi terakhir? Kami masak susulan tanpa biaya.' },
    ],
  },
  paket: {
    eyebrow: 'Paket & harga',
    judul: 'Harga jujur, porsi tidak pelit.',
    deskripsi:
      'Semua harga di bawah sudah termasuk pajak, alat saji, dan ongkir area Sleman–Kota–Bantul untuk pemesanan di atas 100 pax. Tidak ada biaya siluman.',
  },
  galeri: {
    eyebrow: 'Galeri acara',
    judul: 'Bukti lebih enak dari janji.',
    deskripsi:
      'Foto asli dari acara pelanggan — bukan stok foto studio. Klik foto mana pun untuk melihat lebih besar.',
  },
  pemesanan: {
    eyebrow: 'Form pemesanan',
    judul: 'Ceritakan acaramu, kami balas hari ini juga.',
    deskripsi:
      'Isi form di bawah — estimasi penawaran langsung muncul. Setelah itu tinggal kirim ke WhatsApp kami, beres.',
  },
}

const LIST_KEYS = ['layanan', 'paketMenu', 'menuAndalan', 'galeri', 'faq', 'langkahPesan']

export const useContentStore = defineStore('content', {
  state: () => ({
    // Data bawaan (fallback) — website tetap tampil walau Supabase kosong/offline.
    layanan: clone(fallbackLayanan),
    paketMenu: clone(fallbackPaketMenu),
    menuAndalan: clone(fallbackMenuAndalan),
    galeri: clone(fallbackGaleri),
    faq: clone(fallbackFaq),
    langkahPesan: clone(fallbackLangkah),
    kontak: clone(DEFAULT_KONTAK),
    pages: clone(DEFAULT_PAGES),
    // Status sinkronisasi
    loaded: false,
    loading: false,
    fromDatabase: false,
    error: '',
    updatedAt: {},
  }),
  getters: {
    waNumber: (s) => (s.kontak?.waNumber || WA_NUMBER).replace(/\D/g, ''),
    waDisplay: (s) => {
      const raw = (s.kontak?.waNumber || WA_NUMBER).replace(/\D/g, '')
      const local = raw.startsWith('62') ? '0' + raw.slice(2) : raw
      return local.replace(/(\d{4})(?=\d)/g, '$1-')
    },
    isSeeded: (s) => Object.keys(s.updatedAt).length > 0,
  },
  actions: {
    waLink(pesan) {
      return `https://wa.me/${this.waNumber}?text=${encodeURIComponent(pesan)}`
    },
    applySection(key, data) {
      if (data == null) return
      if (LIST_KEYS.includes(key)) {
        if (Array.isArray(data)) this[key] = data
      } else if (key === 'kontak' && typeof data === 'object') {
        this.kontak = { ...clone(DEFAULT_KONTAK), ...data }
      } else if (key === 'pages' && typeof data === 'object') {
        const merged = clone(DEFAULT_PAGES)
        for (const page of Object.keys(merged)) {
          if (data[page]) merged[page] = { ...merged[page], ...clone(data[page]) }
        }
        this.pages = merged
      }
    },
    async loadContent(force = false) {
      if (this.loaded && !force) return
      if (this.loading) return
      this.loading = true
      try {
        if (!supabase) return
        const { data, error } = await supabase
          .from('site_content')
          .select('key, data, updated_at')
          .order('key')
        if (error) throw error
        for (const row of data ?? []) {
          this.applySection(row.key, row.data)
          this.updatedAt[row.key] = row.updated_at
        }
        if (data?.length) this.fromDatabase = true
      } catch (e) {
        this.error = e?.message || 'Gagal memuat konten dari database.'
      } finally {
        this.loaded = true
        this.loading = false
      }
    },
    async saveSection(key, data) {
      if (!supabase) throw new Error('Supabase belum diatur (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).')
      const { data: row, error } = await supabase
        .from('site_content')
        .upsert({ key, data }, { onConflict: 'key' })
        .select('key, data, updated_at')
        .single()
      if (error) throw error
      this.applySection(key, data)
      this.updatedAt[key] = row?.updated_at || new Date().toISOString()
      this.fromDatabase = true
      return row
    },
    // Sekali klik: masukkan seluruh data website saat ini ke Supabase.
    async seedToDatabase() {
      const sections = {
        layanan: this.layanan,
        paketMenu: this.paketMenu,
        menuAndalan: this.menuAndalan,
        galeri: this.galeri,
        faq: this.faq,
        langkahPesan: this.langkahPesan,
        kontak: this.kontak,
        pages: this.pages,
      }
      for (const [key, data] of Object.entries(sections)) {
        await this.saveSection(key, clone(data))
      }
    },
  },
})
