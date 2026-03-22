<template>
  <header class="app-header" :class="{ scrolled: isScrolled }">
    <div class="container header-inner">
      <router-link to="/" class="logo">
        <span class="logo-text">{{ t('common.siteName') }}</span>
        <span class="logo-tagline">{{ t('common.tagline') }}</span>
      </router-link>

      <div class="header-right">
        <div class="lang-switcher">
          <button
            v-for="loc in supportedLocales"
            :key="loc.code"
            class="lang-btn"
            :class="{ active: locale === loc.code }"
            @click="switchLocale(loc.code)"
          >
            {{ loc.label }}
          </button>
        </div>

        <button
          class="nav-toggle"
          :class="{ active: mobileMenuOpen }"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-label="t('nav.menu')"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav class="nav" :class="{ open: mobileMenuOpen }">
          <div class="nav-lang-mobile">
            <button
              v-for="loc in supportedLocales"
              :key="loc.code"
              class="lang-btn"
              :class="{ active: locale === loc.code }"
              @click="switchLocale(loc.code)"
            >
              {{ loc.label }}
            </button>
          </div>
          <router-link to="/" class="nav-link" @click="closeMenu">{{ t('nav.home') }}</router-link>
          <router-link to="/products" class="nav-link" @click="closeMenu">{{ t('nav.products') }}</router-link>
          <router-link to="/about" class="nav-link" @click="closeMenu">{{ t('nav.about') }}</router-link>
          <router-link to="/contact" class="nav-link nav-cta" @click="closeMenu">{{ t('nav.contact') }}</router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale, supportedLocales } from '@/i18n'

const { t, locale } = useI18n()
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const switchLocale = (code) => {
  setLocale(code)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const closeMenu = () => {
  mobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.app-header.scrolled {
  box-shadow: 0 2px 20px rgba(15, 76, 129, 0.08);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.lang-switcher {
  display: flex;
  gap: 4px;
}

.lang-btn {
  padding: 6px 12px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-light);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s;
}

.lang-btn:hover,
.lang-btn.active {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: rgba(15, 76, 129, 0.05);
}

.logo {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-primary);
  letter-spacing: -0.5px;
}

.logo-tagline {
  font-size: 0.7rem;
  color: var(--color-text-light);
  letter-spacing: 1px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  padding: 8px 16px;
  font-weight: 600;
  color: var(--color-text);
  transition: color 0.2s;
  position: relative;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-primary);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width 0.3s;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 60%;
}

.nav-cta {
  margin-left: 12px;
  padding: 10px 20px;
  background: var(--color-primary);
  color: white !important;
  border-radius: var(--radius);
}

.nav-cta::after {
  display: none;
}

.nav-cta:hover {
  background: var(--color-primary-light);
}

/* Mobile */
.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}

.nav-toggle span {
  width: 24px;
  height: 2px;
  background: var(--color-primary);
  transition: 0.3s;
}

.nav-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.nav-toggle.active span:nth-child(2) {
  opacity: 0;
}

.nav-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.nav-lang-mobile {
  display: none;
}

@media (max-width: 768px) {
  .lang-switcher {
    display: none;
  }

  .nav-lang-mobile {
    display: flex;
    justify-content: center;
    gap: 8px;
    padding-bottom: 16px;
    margin-bottom: 16px;
    border-bottom: 1px solid var(--color-border);
  }

  .nav-toggle {
    display: flex;
  }

  .nav {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 24px;
    gap: 0;
    box-shadow: var(--shadow-lg);
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    transition: all 0.3s;
  }

  .nav.open {
    max-height: 450px;
    opacity: 1;
  }

  .nav-link {
    padding: 16px;
    width: 100%;
    text-align: center;
    border-bottom: 1px solid var(--color-border);
  }

  .nav-link:last-of-type {
    border-bottom: none;
  }

  .nav-cta {
    margin: 16px 0 0;
  }
}
</style>
