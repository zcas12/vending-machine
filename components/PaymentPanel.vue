<template>
  <div class="panel">
    <h3>결제</h3>

    <div class="method-buttons">
      <button
          @click="selectMethod('cash')"
          :class="{ active: paymentMethod === 'cash' }"
      >
        현금
      </button>

      <button
          @click="selectMethod('card')"
          :disabled="paymentStore.balance > 0"
          :class="{ active: paymentMethod === 'card' }"
      >
        카드
      </button>
    </div>

    <div v-if="paymentMethod === 'cash'" class="cash-panel">
      <p>금액 투입</p>
      <button v-for="m in money" :key="m" @click="insertCash(m)">
        {{ m }}원
      </button>
    </div>

    <p v-if="paymentMethod === 'card'">카드는 승인 시 즉시 결제됩니다</p>
  </div>
</template>

<script setup>
import { usePaymentStore } from '~/stores/payment'

const paymentStore = usePaymentStore()
const paymentMethod = computed(() => paymentStore.paymentMethod)
const money = [100, 500, 1000, 5000, 10000]

const selectMethod = paymentStore.selectMethod
const insertCash = paymentStore.insertCash
</script>
<style>
.method-buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.method-buttons button {
  padding: 8px 14px;
  border: 1px solid #ccc;
  background: #f5f5f5;
  cursor: pointer;
}

.method-buttons button.active {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
  font-weight: bold;
}

.cash-panel button {
  padding: 8px 14px;
  border: 1px solid #ccc;
  background: #f5f5f5;
  cursor: pointer;
  margin-right: 6px;
  margin-top: 4px;
}
</style>