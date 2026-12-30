let productionInterval

export default {
  namespaced: true,
  state: {
    cookies: 0,
    cookiesPerSecond: 0,
  },
  getters: {
    cookiesPerSecond: (state, _getters, _rootState, rootGetters) => {
      const total = rootGetters['upgrades/cookiesPerSecond'] + state.cookiesPerSecond
      return Math.max(0, Math.round(total * 10) / 10)
    },
  },
  mutations: {
    addCookie(state) {
      state.cookies++
    },
    addCookies(state, count) {
      state.cookies = Math.max(0, Math.round((state.cookies + count) * 10) / 10)
    },
    addCookiesPerSecond(state, count) {
      state.cookiesPerSecond = Math.round((state.cookiesPerSecond + count) * 10) / 10
    },
    spendCookies(state, count) {
      state.cookies -= count
    },
    setCookies(state, count) {
      state.cookies = count
    },
    setCookiesPerSecond(state, count) {
      state.cookiesPerSecond = count
    },
  },
  actions: {
    startAutoProduction({ commit, getters }) {
      if (productionInterval) return

      productionInterval = setInterval(() => {
        const cookiesPerSecond = getters.cookiesPerSecond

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
