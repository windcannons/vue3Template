import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    count: 1
  }),
  actions: {
    increment() {
      this.count++
    }
  },
  persist: {
    key: 'store', // 设置存储的 key
    storage: localStorage // 表示存储在 localStorage
  }
})
