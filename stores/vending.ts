import { defineStore } from 'pinia'
import { usePaymentStore } from './payment'
import { useProductStore } from './product'

export const useVendingStore = defineStore('vending', {
    state: () => ({
        selectedProductId: null as string | null,
        message: '',
        timeoutId: null as ReturnType<typeof setTimeout> | null,
        isProcessing: false
    }),

    getters: {
        /*선택된 제품*/
        selectedProduct: (state) => {
            if (!state.selectedProductId) return null
            const productStore = useProductStore()
            return productStore.getProductById(state.selectedProductId)
        },
        /*구매가능여부*/
        canPurchase(state) {
            const paymentStore = usePaymentStore()
            const productStore = useProductStore()

            if (!state.selectedProductId) return false

            const product = productStore.getProductById(state.selectedProductId)
            if (!product || product.stock <= 0) return false

            if (paymentStore.paymentMethod === 'card') return true
            if (paymentStore.paymentMethod === 'cash') {
                return paymentStore.balance >= product.price
            }

            return false
        }

    },

    actions: {
        /*상품선택 유효시간 start*/
        startTimeout() {
            this.clearTimeout()
            this.message = ''

            this.timeoutId = setTimeout(() => {
                const paymentStore = usePaymentStore()
                /*현금 투입시 타임아웃 체크 x*/
                if (paymentStore.balance > 0) return

                if (this.selectedProductId) {
                    this.selectedProductId = null // 상품 선택 초기화
                    this.message = '시간이 초과되어 상품 선택이 취소되었습니다'
                }
            }, 10000) // 10초
        },
        /*상품선택 유효시간 clear*/
        clearTimeout() {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId)
                this.timeoutId = null
            }
        },
        /*음료 선택*/
        selectProduct(productId: string) {
            this.selectedProductId = productId
            this.message = ''
            this.startTimeout()
        },
        /*구매하기*/
        purchase() {
            if (this.isProcessing) return
            this.isProcessing = true

            const product = this.selectedProduct
            const paymentStore = usePaymentStore()
            const productStore = useProductStore()

            if (!this.selectedProductId) {
                this.message = '상품을 선택해주세요'
                this.isProcessing = false
                return
            }

            if (!paymentStore.paymentMethod) {
                this.message = '결제 수단을 선택해주세요'
                this.isProcessing = false
                return
            }

            if (!product || product.stock <= 0) {
                this.message = '품절된 상품입니다'
                this.isProcessing = false
                return
            }

            if (paymentStore.paymentMethod === 'cash') {
                if (paymentStore.balance < product.price) {
                    this.message = '금액이 부족합니다'
                    this.isProcessing = false
                    return
                }

                paymentStore.deduct(product.price)
            }

            //정상 구매 재고 하락
            productStore.decreaseStock(product.id)

            //거스름돈 처리
            if (paymentStore.paymentMethod === 'cash') {
                const change = paymentStore.balance

                if (change > 0) {
                    this.message = `${product.name} 구매 완료! 거스름돈 ${change}원 반환`
                } else {
                    this.message = `${product.name} 구매 완료!`
                }

                paymentStore.reset()
            }

            if (paymentStore.paymentMethod === 'card') {
                this.message = `${product.name} 구매 완료!`
                paymentStore.reset()
            }

            this.selectedProductId = null
            this.clearTimeout()
            this.isProcessing = false
        },
        /*거스름돈 반환*/
        returnChange() {
            const paymentStore = usePaymentStore()

            if (paymentStore.balance > 0) {
                const change = paymentStore.balance

                paymentStore.reset()
                this.selectedProductId = null
                this.clearTimeout()

                this.message = `거스름돈 ${change}원이 반환되었습니다`
            }
        },
        /*자판기 초기화*/
        reset(){
            const paymentStore = usePaymentStore()

            // 잔돈 있는 경우
            if (paymentStore.paymentMethod === 'cash' && paymentStore.balance > 0) {
                this.message = `잔돈 ${paymentStore.balance}원이 반환되었습니다`
            } else {
                this.message = ''
            }
            paymentStore.reset()          // 결제 초기화
            this.selectedProductId = null // 상품 선택 초기화
            this.clearTimeout()
        }
    }
})