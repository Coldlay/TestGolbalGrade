<template>
  <footer class="app-footer">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="footer-logo">{{ t('common.siteName') }}</span>
            <p class="footer-desc">{{ t('footer.desc') }}</p>
          </div>

          <div class="footer-links">
            <h4>{{ t('footer.quickNav') }}</h4>
            <router-link to="/">{{ t('nav.home') }}</router-link>
            <router-link to="/products">{{ t('nav.products') }}</router-link>
            <router-link to="/about">{{ t('nav.about') }}</router-link>
            <router-link to="/contact">{{ t('nav.contact') }}</router-link>
          </div>

          <div class="footer-contact">
            <h4>{{ t('footer.contact') }}</h4>
            <p>📧 export@globaltrade.com</p>
            <p>📞 +86 400-888-8888</p>
            <p>📍 {{ t('contactPage.info.address1') }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>© {{ currentYear }} {{ t('common.siteName') }}. All rights reserved. | {{ t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const currentYear = computed(() => new Date().getFullYear())
</script>
