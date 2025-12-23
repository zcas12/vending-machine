<template>
  <div class="panel action-panel">
    <button
      class="purchase-btn"
      @click="purchase"
      :disabled="!canPurchase || vendingStore.isProcessing"
    >
      {{ vendingStore.isProcessing ? '처리 중...' : '구매' }}
    </button>
    <button
        v-if="paymentMethod === 'cash' && paymentStore.balance > 0"
        class="change-btn"
        @click="returnChange"
    >
      거스름돈 반환
    </button>
    <button
      class="cancel-btn"
      @click="cancel"
    >
      취소
    </button>
    {{vendingStore.message}}
  </div>
</template>

<script setup>
import { useVendingStore } from '~/stores/vending'
import { usePaymentStore } from '~/stores/payment'

const vendingStore = useVendingStore()
const paymentStore = usePaymentStore()

/*구매 가능 체크*/
const canPurchase = computed(() =>
    !!paymentStore.paymentMethod && !!vendingStore.selectedProduct
)
const paymentMethod = computed(() => paymentStore.paymentMethod)

const returnChange = () => {
  vendingStore.returnChange()
}
const purchase = vendingStore.purchase
const cancel = vendingStore.reset
</script>
<style>
.action-panel {
  display: flex;
  gap: 10px;
}
.action-panel button{
  padding: 8px 14px;
  cursor: pointer;
}
.purchase-btn {
  background: #4caf50;
  color: white;
  border: none;

}
.purchase-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.cancel-btn {
  background: #f5f5f5;
  border: 1px solid #ccc;
}
.change-btn {
  background: #ff9800;
  color: white;
  border: none;
}
</style>