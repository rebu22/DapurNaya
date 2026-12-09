<template>
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
    <div class="blob-a absolute -left-24 top-10 h-80 w-80 bg-sand/50 blur-3xl"></div>
    <div class="blob-b absolute -right-24 bottom-10 h-80 w-80 bg-clay/15 blur-3xl"></div>

    <div class="card-radius-1 relative w-full max-w-md border border-timber/50 bg-cream p-8 shadow-float md:p-10">
      <div class="flex items-center gap-3">
        <span class="flex h-12 w-12 items-center justify-center rounded-full bg-moss text-xl text-mist">
          <i class="fa-solid fa-kitchen-set"></i>
        </span>
        <span class="leading-tight">
          <span class="font-display block text-2xl font-bold text-loam">DapurNaya</span>
          <span class="block text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Area Admin</span>
        </span>
      </div>

      <h1 class="font-display mt-8 text-3xl font-bold text-loam">Masuk dashboard</h1>
      <p class="mt-2 text-sm leading-relaxed text-bark">
        Halaman ini hanya untuk pengelola DapurNaya. Masukkan email dan password admin yang sudah kamu buat.
      </p>

      <p v-if="!isSupabaseConfigured" class="mt-5 rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">
        Supabase belum diatur — isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dulu di `.env.local`.
      </p>

      <form class="mt-6 space-y-4" @submit.prevent="masuk">
        <div>
          <label for="email" class="admin-label">Email</label>
          <input id="email" v-model.trim="email" type="email" required autocomplete="username" placeholder="nama@email.com" class="admin-input" />
        </div>
        <div>
          <label for="password" class="admin-label">Password</label>
          <input id="password" v-model="password" type="password" required autocomplete="current-password" placeholder="••••••••" class="admin-input" />
        </div>
        <p v-if="error" class="rounded-2xl bg-sienna/10 px-5 py-3 text-sm font-bold text-sienna">{{ error }}</p>
        <button type="submit" :disabled="loading || !isSupabaseConfigured" class="admin-btn-primary w-full">
          <i class="fa-solid fa-right-to-bracket"></i>
          {{ loading ? 'Memeriksa…' : 'Masuk' }}
        </button>
      </form>

      <RouterLink to="/" class="mt-6 inline-block text-sm font-bold text-moss hover:text-clay">
        <i class="fa-solid fa-arrow-left mr-1"></i> Kembali ke website
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { isSupabaseConfigured } from '@/lib/supabase'
import { useAuthStore } from '@/stores/auth.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function masuk() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value)
    const tujuan = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/admin'
    await router.replace(tujuan)
  } catch (e) {
    error.value =
      e?.message?.includes('Invalid login credentials')
        ? 'Email atau password salah. Coba lagi ya.'
        : e?.message || 'Gagal masuk. Coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>
