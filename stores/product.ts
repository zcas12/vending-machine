import { defineStore } from 'pinia'

export interface Product {
    id: string
    name: string
    price: number
    stock: number
}

export const useProductStore = defineStore('product', {
    state: () => ({
        products: [
            { id: 'cola', name: '콜라', price: 1100, stock: 1 },
            { id: 'water', name: '물', price: 600, stock: 10 },
            { id: 'coffee', name: '커피', price: 700, stock: 7 }
        ] as Product[]
    }),

    getters: {
        getProductById: (state) => {
            return (id: string) => state.products.find(p => p.id === id)
        }
    },

    actions: {
        /*재고 줄이기*/
        decreaseStock(id: string) {
            const product = this.products.find(p => p.id === id)
            if (!product) throw new Error('상품 없음')
            if (product.stock <= 0) throw new Error('품절')

            product.stock--
        }
    }
})