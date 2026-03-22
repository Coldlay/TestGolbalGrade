import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN.js'
import en from './locales/en.js'

const LOCALE_KEY = 'locale'

export const supportedLocales = [
  { code: 'zh-CN', label: '中文' },
  { code: 'en', label: 'EN' },
]

const savedLocale = localStorage.getItem(LOCALE_KEY)
const defaultLocale = savedLocale && ['zh-CN', 'en'].includes(savedLocale) ? savedLocale : 'zh-CN'

export const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    en,
  },
})

export function setLocale(locale) {
  i18n.global.locale.value = locale
  localStorage.setItem(LOCALE_KEY, locale)
  document.documentElement.lang = locale.startsWith('zh') ? 'zh-CN' : 'en'
}

document.documentElement.lang = defaultLocale.startsWith('zh') ? 'zh-CN' : 'en'
