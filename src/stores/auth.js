import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'

let listening = false

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    ready: false,
  }),
  getters: {
    isLoggedIn: (s) => Boolean(s.user),
  },
  actions: {
    init() {
      if (listening) return
      listening = true
      if (!supabase) {
        this.ready = true
        return
      }
      supabase.auth.getSession().then(({ data }) => {
        this.user = data?.session?.user ?? null
        this.ready = true
      })
      supabase.auth.onAuthStateChange((_event, session) => {
        this.user = session?.user ?? null
        this.ready = true
      })
    },
    async login(email, password) {
      if (!supabase) throw new Error('Supabase belum diatur. Hubungi pengembang.')
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      this.user = data?.user ?? null
      return data
    },
    async logout() {
      if (supabase) await supabase.auth.signOut()
      this.user = null
    },
  },
})
