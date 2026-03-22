<template>
  <div class="about">
    <section class="page-hero">
      <div class="container">
        <h1>{{ t('aboutPage.title') }}</h1>
        <p>{{ t('aboutPage.subtitle') }}</p>
      </div>
    </section>

    <section class="about-intro">
      <div class="container">
        <div class="intro-content">
          <div class="intro-text">
            <h2>{{ t('aboutPage.intro.title') }}</h2>
            <p>{{ t('aboutPage.intro.p1') }}</p>
            <p>{{ t('aboutPage.intro.p2') }}</p>
          </div>
          <div class="intro-stats">
            <div class="stat">
              <span class="stat-num">15+</span>
              <span class="stat-label">{{ t('aboutPage.stats.years') }}</span>
            </div>
            <div class="stat">
              <span class="stat-num">50+</span>
              <span class="stat-label">{{ t('aboutPage.stats.countries') }}</span>
            </div>
            <div class="stat">
              <span class="stat-num">1000+</span>
              <span class="stat-label">{{ t('aboutPage.stats.clients') }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="about-values">
      <div class="container">
        <h2 class="section-title">{{ t('aboutPage.values.title') }}</h2>
        <div class="values-grid">
          <div class="value-card">
            <h3>{{ t('aboutPage.values.quality.title') }}</h3>
            <p>{{ t('aboutPage.values.quality.desc') }}</p>
          </div>
          <div class="value-card">
            <h3>{{ t('aboutPage.values.integrity.title') }}</h3>
            <p>{{ t('aboutPage.values.integrity.desc') }}</p>
          </div>
          <div class="value-card">
            <h3>{{ t('aboutPage.values.service.title') }}</h3>
            <p>{{ t('aboutPage.values.service.desc') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped>
.about {
  padding-top: 72px;
}

.page-hero {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  padding: 80px 0 60px;
  text-align: center;
}

.page-hero h1 {
  font-size: 2.5rem;
  margin-bottom: 12px;
}

.page-hero p {
  opacity: 0.9;
}

.about-intro {
  padding: 80px 0;
}

.intro-content {
  max-width: 900px;
  margin: 0 auto;
}

.intro-text h2 {
  font-size: 2rem;
  color: var(--color-primary-dark);
  margin-bottom: 24px;
}

.intro-text p {
  color: var(--color-text-light);
  margin-bottom: 20px;
  line-height: 1.8;
}

.intro-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-top: 48px;
  padding-top: 48px;
  border-top: 1px solid var(--color-border);
}

.stat {
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.stat-label {
  font-size: 0.95rem;
  color: var(--color-text-light);
}

.about-values {
  padding: 80px 0;
  background: var(--color-bg-alt);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.value-card {
  background: white;
  padding: 40px 32px;
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-primary);
}

.value-card h3 {
  font-size: 1.25rem;
  color: var(--color-primary-dark);
  margin-bottom: 12px;
}

.value-card p {
  color: var(--color-text-light);
  font-size: 0.95rem;
  line-height: 1.7;
}
</style>
