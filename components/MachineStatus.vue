<template>
  <div class="panel">
    <h3>자판기 상태</h3>
    <p>선택 음료: {{ selectedProduct?.name ?? '없음' }}</p>
    <p>결제 수단: {{ paymentMethod ?? '선택 안됨' }}</p>
    <p>잔액: {{ balance }}원</p>
  </div>
</template>

<script setup>
import { usePaymentStore } from '~/stores/payment'
import { useVendingStore } from '~/stores/vending'

const paymentStore = usePaymentStore()
const vendingStore = useVendingStore()

const paymentMethod = computed(() => paymentStore.paymentMethod)
const balance = computed(() => paymentStore.balance)
const selectedProduct = computed(() => vendingStore.selectedProduct)
</script>