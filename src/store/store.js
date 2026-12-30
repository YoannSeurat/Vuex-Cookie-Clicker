import { createStore } from 'vuex'
import cookies from './cookies.js'
import upgrades from './upgrades.js'

const STORAGE_KEY = 'vuex-cookie-clicker-save'

const localStoragePlugin = (store) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      if (typeof saved?.cookies === 'number' && Number.isFinite(saved.cookies)) {
        store.commit('cookies/setCookies', saved.cookies)
      }
      if (typeof saved?.cookiesPerSecond === 'number' && Number.isFinite(saved.cookiesPerSecond)) {
        store.commit('cookies/setCookiesPerSecond', saved.cookiesPerSecond)
      }
      if (saved?.counts && typeof saved.counts === 'object') {
        store.commit('upgrades/setUpgradeCounts', saved.counts)
      }
    }
  } catch {
    // Ignore corrupted or unavailable localStorage data
  }

  store.subscribe((_mutation, state) => {
    try {
      const counts = Object.fromEntries(
        state.upgrades.upgrades
          .filter((upgrade) => (upgrade.count ?? 0) > 0)
          .map((upgrade) => [upgrade.name, upgrade.count]),
      )

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cookies: state.cookies.cookies,
          cookiesPerSecond: state.cookies.cookiesPerSecond,
          counts,
        }),
      )
    } catch {
      // Ignore storage errors (e.g. private browsing quota)
    }
  })
}

export default createStore({
  modules: {
    cookies,
    upgrades,
  },
  actions: {
    resetProgress({ commit }) {
      commit('cookies/setCookies', 0)
      commit('cookies/setCookiesPerSecond', 0)
      commit('upgrades/setUpgradeCounts', {})
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        // Ignore storage errors
      }
    },
  },
  plugins: [localStoragePlugin],
})
