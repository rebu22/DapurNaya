<template>
  <div class="min-h-screen" :class="{ 'pb-20 sm:pb-16': !isAdmin }">
    <template v-if="!isAdmin">
      <AppHeader />
      <main>
        <RouterView v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
      <AppFooter />
      <WaFloat />
    </template>
    <RouterView v-else />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import WaFloat from '@/components/WaFloat.vue'
import { useContentStore } from '@/stores/content.js'
import { useAuthStore } from '@/stores/auth.js'

const route = useRoute()
const isAdmin = computed(() => route.path.startsWith('/admin'))

onMounted(() => {
  useAuthStore().init()
  useContentStore().loadContent()
})
</script>
