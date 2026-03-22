<template>
  <div class="products">
    <section class="page-hero">
      <div class="container">
        <h1>{{ t('productsPage.title') }}</h1>
        <p>{{ t('productsPage.subtitle') }}</p>
      </div>
    </section>

    <section class="products-content">
      <div class="container">
        <div class="category-tabs">
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="tab-btn"
            :class="{ active: activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            {{ t(`productsPage.categories.${cat.id}`) }}
          </button>
        </div>

        <div class="products-grid">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="product-item"
          >
            <div class="product-icon">{{ product.icon }}</div>
            <h3>{{ t(`productsPage.items.${product.key}.name`) }}</h3>
            <p>{{ t(`productsPage.items.${product.key}.desc`) }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const categories = [
  { id: 'all' },
  { id: 'electronics' },
  { id: 'hardware' },
  { id: 'daily' },
  { id: 'textile' }
]

const products = [
  { id: 1, key: 'electronicComponents', category: 'electronics', icon: '⚡' },
  { id: 2, key: 'semiconductors', category: 'electronics', icon: '🔌' },
  { id: 3, key: 'connectors', category: 'electronics', icon: '🔗' },
  { id: 4, key: 'handTools', category: 'hardware', icon: '🔧' },
  { id: 5, key: 'powerTools', category: 'hardware', icon: '⚙️' },
  { id: 6, key: 'hardwareParts', category: 'hardware', icon: '📎' },
  { id: 7, key: 'homeGoods', category: 'daily', icon: '🏠' },
  { id: 8, key: 'kitchenware', category: 'daily', icon: '🍳' },
  { id: 9, key: 'storage', category: 'daily', icon: '📦' },
  { id: 10, key: 'fabrics', category: 'textile', icon: '🧵' },
  { id: 11, key: 'homeTextile', category: 'textile', icon: '🛏️' },
  { id: 12, key: 'industrialFabric', category: 'textile', icon: '🏭' }
]

const activeCategory = ref('all')

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products
  return products.filter(p => p.category === activeCategory.value)
})
</script>

<style scoped>
.products {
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

.products-content {
  padding: 60px 0 100px;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 48px;
  justify-content: center;
}

.tab-btn {
  padding: 12px 24px;
  border: 2px solid var(--color-border);
  background: white;
  border-radius: var(--radius);
  font-weight: 600;
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition);
}

.tab-btn:hover,
.tab-btn.active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: white;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.product-item {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 32px;
  transition: all var(--transition);
}

.product-item:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.product-icon {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.product-item h3 {
  font-size: 1.2rem;
  color: var(--color-primary-dark);
  margin-bottom: 8px;
}

.product-item p {
  color: var(--color-text-light);
  font-size: 0.9rem;
}
</style>
