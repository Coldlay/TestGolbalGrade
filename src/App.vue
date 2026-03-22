<template>
  <div id="app">
    <AppHeader />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
const { t, locale } = useI18n()

function updateTitle() {
  const titleKey = route.meta.titleKey
  document.title = titleKey ? t(titleKey) : t('pageTitles.default')
}

watch([() => route.meta.titleKey, locale], updateTitle, { immediate: true })
</script>

<style scoped>
.main-content {
  min-height: calc(100vh - 140px);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
