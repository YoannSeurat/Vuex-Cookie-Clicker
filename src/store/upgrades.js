export default {
  namespaced: true,
  state: {
    upgrades: [
      {
        name: 'Four',
        description: 'Un autre four pour cuire encore plus de cookies',
        cost: 30,
        cookiesPerSecond: 0.2,
      },
      {
        name: 'Thermomix',
        description: 'Un robot cuiseur basique pour vous aider',
        cost: 100,
        cookiesPerSecond: 1,
      },
      {
        name: 'Amateur de cuisine',
        description: 'Un commis de cuisine qui travaille pour vous',
        cost: 500,
        cookiesPerSecond: 7,
      },
      {
        name: 'Fournisseur',
        description: 'Un partenariat avec un fournisseur local pour avoir les ingrédients plus rapidement',
        cost: 1_000,
        cookiesPerSecond: 20,
      },
      {
        name: 'Cuisinier professionnel',
        description: 'Philippe Etchebest en personne dans votre cuisine (la chance)',
        cost: 10_000,
        cookiesPerSecond: 250,
      },
      {
        name: 'Robot dernier cri',
        description: 'Un robot boosté à l\'IA parce que de toute façon on va tous se faire remplacer et l\'humanité est foutue... mais bref',
        cost: 250_000,
        cookiesPerSecond: 8_000, //31
      },
      {
        name: 'Usine',
        description: 'Tout un bâtiment rempli d\'employés et de machines qui ne font que des cookies toute la journée',
        cost: 2_000_000,
        cookiesPerSecond: 70_000, //28
      },
      {
        name: 'Ville',
        description: 'Une ville de taille moyenne reconvertie uniquement pour votre production de cookies',
        cost: 30_000_000,
        cookiesPerSecond: 1_300_000, //23
      },
      {
        name: 'La Terre entière',
        description: 'Littéralement toute la population de la Terre sous votre commande, vous êtes le roi du monde, les gens vous acclament',
        cost: 200_000_000,
        cookiesPerSecond: 10_000_000, //20
      },
      {
        name: 'Constellation',
        description: 'Rien ne vous arrêtera 😈 vous voulez toujours plus 🤑 vous allez conquérir des planètes lointaines et inconnues au profit de vos cookies et du capitalisme',
        cost: 1_000_000_000,
        cookiesPerSecond: 75_000_000, //13
      },
      {
        name: 'Bernard Arnault',
        description: 'Tout ce chemin et vous venez à pein d\'arriver à l\'équivalent de la fortune de la personne la plus riche de France, type shit',
        cost: 184_000_000_000, // environ sa vraie fortune btw
        cookiesPerSecond: 1,
        requires: 'Constellation',
      },
    ],
  },
  getters: {
    cookiesPerSecond: (state) =>
      state.upgrades.reduce(
        (total, upgrade) => total + upgrade.cookiesPerSecond * (upgrade.count ?? 0),
        0,
      ),
    visibleUpgrades: (state) =>
      state.upgrades.filter((upgrade) => {
        if (!upgrade.requires) return true
        const required = state.upgrades.find((u) => u.name === upgrade.requires)
        return (required?.count ?? 0) > 0
      }),
    hasBernardArnault: (state) => {
      const bernard = state.upgrades.find((u) => u.name === 'Bernard Arnault')
      return (bernard?.count ?? 0) > 0
    },
  },
  mutations: {
    addUpgrades(state, { name, count }) {
      const upgrade = state.upgrades.find((upgrade) => upgrade.name === name)
      upgrade.count = (upgrade.count ?? 0) + count
    },
    setUpgradeCounts(state, counts) {
      state.upgrades.forEach((upgrade) => {
        const savedCount = counts?.[upgrade.name]
        if (typeof savedCount === 'number' && savedCount > 0) {
          upgrade.count = savedCount
        } else {
          delete upgrade.count
        }
      })
    },
  },
  actions: {
    buyUpgrades({ commit, rootState }, { name, count = 1 }) {
      if (count <= 0) return false

      const upgrade = rootState.upgrades.upgrades.find((upgrade) => upgrade.name === name)
      const totalCost = upgrade.cost * count

      if (rootState.cookies.cookies < totalCost) return false

      commit('addUpgrades', { name, count })
      commit('cookies/spendCookies', totalCost, { root: true })
      return true
    },
  },
}
