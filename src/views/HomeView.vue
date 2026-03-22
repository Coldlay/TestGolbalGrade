<template>
  <div class="home">
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="container hero-content">
        <h1 class="hero-title">
          {{ t('home.hero.title') }}<br />
          <span class="highlight">{{ t('home.hero.titleHighlight') }}</span>
        </h1>
        <p class="hero-subtitle">{{ t('home.hero.subtitle') }}</p>
        <div class="hero-actions">
          <router-link to="/products" class="btn btn-accent">{{ t('home.hero.viewProducts') }}</router-link>
          <router-link to="/contact" class="btn btn-outline btn-light">{{ t('home.hero.inquiry') }}</router-link>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <h2 class="section-title">{{ t('home.features.title') }}</h2>
        <p class="section-subtitle">{{ t('home.features.subtitle') }}</p>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🏭</div>
            <h3>{{ t('home.features.supplyChain.title') }}</h3>
            <p>{{ t('home.features.supplyChain.desc') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🌍</div>
            <h3>{{ t('home.features.logistics.title') }}</h3>
            <p>{{ t('home.features.logistics.desc') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📋</div>
            <h3>{{ t('home.features.service.title') }}</h3>
            <p>{{ t('home.features.service.desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="product-preview">
      <div class="container">
        <h2 class="section-title">{{ t('home.products.title') }}</h2>
        <p class="section-subtitle">{{ t('home.products.subtitle') }}</p>
        <div class="product-grid">
          <div class="product-card" v-for="(product, key) in hotProductKeys" :key="key">
            <div class="product-image">{{ productIcons[key] }}</div>
            <h3>{{ t(`hotProducts.${key}.name`) }}</h3>
            <p>{{ t(`hotProducts.${key}.desc`) }}</p>
            <router-link to="/products" class="product-link">{{ t('home.products.learnMore') }}</router-link>
          </div>
        </div>
        <div class="section-cta">
          <router-link to="/products" class="btn btn-primary">{{ t('home.products.viewAll') }}</router-link>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2>{{ t('home.cta.title') }}</h2>
        <p>{{ t('home.cta.subtitle') }}</p>
        <router-link to="/contact" class="btn btn-accent btn-lg">{{ t('home.cta.button') }}</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const hotProductKeys = ['electronics', 'hardware', 'daily', 'textile']
const productIcons = { electronics: '⚡', hardware: '🔧', daily: '🏠', textile: '🧵' }
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  padding-top: 72px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 50%, var(--color-primary-light) 100%);
  opacity: 0.97;
}

.hero-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  opacity: 0.5;
}

.hero-content {
  position: relative;
  z-index: 1;
  color: white;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.hero-title .highlight {
  color: var(--color-accent);
}

.hero-subtitle {
  font-size: 1.25rem;
  opacity: 0.95;
  margin-bottom: 2rem;
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-light {
  color: white !important;
  border-color: rgba(255, 255, 255, 0.8);
}

.btn-light:hover {
  background: rgba(255, 255, 255, 0.15);
}

.features {
  padding: 100px 0;
  background: var(--color-bg-alt);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}

.feature-card {
  background: white;
  padding: 40px 32px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.25rem;
  color: var(--color-primary-dark);
  margin-bottom: 12px;
}

.feature-card p {
  color: var(--color-text-light);
  font-size: 0.95rem;
}

.product-preview {
  padding: 100px 0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.product-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 32px;
  transition: all var(--transition);
}

.product-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.product-image {
  font-size: 3rem;
  margin-bottom: 16px;
}

.product-card h3 {
  font-size: 1.2rem;
  color: var(--color-primary-dark);
  margin-bottom: 8px;
}

.product-card p {
  color: var(--color-text-light);
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.product-link {
  color: var(--color-primary);
  font-weight: 600;
  transition: transform 0.2s;
}

.product-link:hover {
  transform: translateX(4px);
}

.section-cta {
  text-align: center;
}

.cta-section {
  padding: 80px 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  text-align: center;
}

.cta-section h2 {
  font-size: 2rem;
  margin-bottom: 12px;
}

.cta-section p {
  opacity: 0.9;
  margin-bottom: 24px;
}

.btn-lg {
  padding: 16px 40px;
  font-size: 1.1rem;
}
</style>
