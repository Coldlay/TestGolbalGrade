<template>
  <div class="contact">
    <section class="page-hero">
      <div class="container">
        <h1>{{ t('contactPage.title') }}</h1>
        <p>{{ t('contactPage.subtitle') }}</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-form-wrapper">
            <h2>{{ t('contactPage.form.title') }}</h2>
            <form class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">{{ t('contactPage.form.name') }} *</label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    :placeholder="t('contactPage.form.namePlaceholder')"
                  />
                </div>
                <div class="form-group">
                  <label for="company">{{ t('contactPage.form.company') }}</label>
                  <input
                    id="company"
                    v-model="form.company"
                    type="text"
                    :placeholder="t('contactPage.form.companyPlaceholder')"
                  />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="email">{{ t('contactPage.form.email') }} *</label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    :placeholder="t('contactPage.form.emailPlaceholder')"
                  />
                </div>
                <div class="form-group">
                  <label for="phone">{{ t('contactPage.form.phone') }}</label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    :placeholder="t('contactPage.form.phonePlaceholder')"
                  />
                </div>
              </div>
              <div class="form-group">
                <label for="product">{{ t('contactPage.form.product') }}</label>
                <input
                  id="product"
                  v-model="form.product"
                  type="text"
                  :placeholder="t('contactPage.form.productPlaceholder')"
                />
              </div>
              <div class="form-group">
                <label for="message">{{ t('contactPage.form.message') }} *</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="5"
                  required
                  :placeholder="t('contactPage.form.messagePlaceholder')"
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">
                {{ submitting ? t('contactPage.form.submitting') : t('contactPage.form.submitBtn') }}
              </button>
            </form>
          </div>

          <div class="contact-info">
            <h2>{{ t('contactPage.info.title') }}</h2>
            <div class="info-item">
              <span class="info-icon">📧</span>
              <div>
                <strong>{{ t('contactPage.info.email') }}</strong>
                <p>export@globaltrade.com</p>
                <p>inquiry@globaltrade.com</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">📞</span>
              <div>
                <strong>{{ t('contactPage.info.phone') }}</strong>
                <p>+86 400-888-8888</p>
                <p>+86 755-1234-5678</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">📍</span>
              <div>
                <strong>{{ t('contactPage.info.address') }}</strong>
                <p>{{ t('contactPage.info.address1') }}</p>
                <p>{{ t('contactPage.info.address2') }}</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">🕐</span>
              <div>
                <strong>{{ t('contactPage.info.hours') }}</strong>
                <p>{{ t('contactPage.info.hours1') }}</p>
                <p>{{ t('contactPage.info.hours2') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  product: '',
  message: ''
})

const submitting = ref(false)

const handleSubmit = () => {
  submitting.value = true
  setTimeout(() => {
    alert(t('contactPage.form.successMsg'))
    Object.assign(form, {
      name: '',
      company: '',
      email: '',
      phone: '',
      product: '',
      message: ''
    })
    submitting.value = false
  }, 1000)
}
</script>
