import { defineStore } from 'pinia'
import { useVendingStore } from './vending'
export const usePaymentStore = defineStore('payment', {
    state: () => ({
        balance: 0,
        paymentMethod: null as 'cash' | 'card' | null
    }),

    getters: {
        hasMoney: (state) => state.balance > 0
    },

    actions: {
        /*결제 수단 선택*/
        selectMethod(method: 'cash' | 'card') {
            //현금이 들어간 상태에서 카드 변경 불가
            if (this.balance > 0 && method === 'card') {
                return
            }

            this.paymentMethod = method

            if (method === 'card') {
                this.balance = 0
            }
            const vendingStore = useVendingStore()
            vendingStore.startTimeout()
        },
        /*현금투입*/
        insertCash(amount: number) {
            const allowed = [100, 500, 1000, 5000, 10000]
            if (!allowed.includes(amount)) {
                throw new Error('허용되지 않은 금액')
            }

            this.paymentMethod = 'cash'
            this.balance += amount
            const vendingStore = useVendingStore()
            vendingStore.startTimeout()
        },

        /*투입금액에서 상품 가격 빼기*/
        deduct(amount: number) {
            this.balance -= amount
        },

        /*결제 초기화*/
        reset(){
            this.balance = 0
            this.paymentMethod = null
        }
    }
})