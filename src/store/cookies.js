let productionInterval

export default {
  namespaced: true,
  state: {
    cookies: 0,
    cookiesPerSecond: 0,
  },
  getters: {
  },
  mutations: {
    addCookie(state) {
      state.cookies++
    },
    addCookies(state, count) {
      state.cookies += count
    },
    spendCookies(state, count) {
      state.cookies -= count
    },
    setCookies(state, count) {
      state.cookies = count
    },
  },
  actions: {
    startAutoProduction({ commit, rootGetters }) {
      if (productionInterval) return

      productionInterval = setInterval(() => {
        const cookiesPerSecond = rootGetters['upgrades/cookiesPerSecond']

        if (cookiesPerSecond > 0) {
          commit('addCookies', cookiesPerSecond)
        }
      }, 1000)
    },
    stopAutoProduction() {
      clearInterval(productionInterval)
      productionInterval = undefined
    },
  },
}
