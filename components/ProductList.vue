<template>
  <div class="panel">
    <h3>음료 선택</h3>
    <div class="product-buttons">
      <button
          v-for="product in products"
          :key="product.id"
          :disabled="product.stock <= 0"
          @click="selectProduct(product.id)"
          class="product-btn"
          :class="{ selected: selectedProductId === product.id }"
      >
        {{ product.name }} ({{ product.price }}원)
        <span v-if="product.stock <= 0"> - 품절</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '~/stores/product'
import { useVendingStore } from '~/stores/vending'

const productStore = useProductStore()
const vendingStore = useVendingStore()

const products = computed(() => productStore.products)
const selectedProductId = computed(() => vendingStore.selectedProductId)

const selectProduct = vendingStore.selectProduct

</script>
<style>
.product-buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.product-btn {
  padding: 10px 14px;
  border: 1px solid #ccc;
  background: #f9f9f9;
  cursor: pointer;
}

.product-btn.selected {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}

.product-btn:hover:not(:disabled) {
  background: #4caf50;
  color: white;
}
.product-btn span {
  color: #d32f2f;
  font-size: 13px;
  margin-left: 8px;
}
</style>