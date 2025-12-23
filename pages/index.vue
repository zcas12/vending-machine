<template>
  <div class="vending">
    <h1>자판기</h1>
    <ProductList />
    <PaymentPanel />
    <MachineStatus />
    <ActionPanel />
    <OutputPanel />
  </div>
</template>

<script setup>
import MachineStatus from '~/components/MachineStatus.vue'
import PaymentPanel from '~/components/PaymentPanel.vue'
import ProductList from '~/components/ProductList.vue'
import ActionPanel from '~/components/ActionPanel.vue'
import OutputPanel from '~/components/OutputPanel.vue'
</script>

<style scoped>
.vending {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
</style>