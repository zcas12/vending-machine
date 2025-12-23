<template>
  <div class="panel" v-if="result">
    <h3>결과</h3>
    <p>음료: {{ result.product }}</p>
    <p v-if="result.change">거스름돈: {{ result.change }}원</p>
  </div>
</template>

<script setup>
import { useVendingStore } from '~/stores/vending'

const vendingStore = useVendingStore()
const result = computed(() => vendingStore.lastResult)
</script>