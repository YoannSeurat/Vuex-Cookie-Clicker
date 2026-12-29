<script>
const numberFormatter = new Intl.NumberFormat('fr-FR')

export default {
  props: {
    upgrade: {
      type: Object,
      required: true,
    },
  },
  methods: {
    formatNumber(value) {
      return numberFormatter.format(value)
    },
  },
}
</script>

<template>
  <div class="upgrade">
    <div>
      <div class="row">
        <p>{{ formatNumber(upgrade.count ?? 0) }}</p>
        <h3>{{ upgrade.name }}</h3>
      </div>
      <p>{{ upgrade.description }}</p>
      <p>+ {{ formatNumber(upgrade.cookiesPerSecond) }} cookies/seconde</p>
      <p>Coût: {{ formatNumber(upgrade.cost) }} cookies</p>
    </div>
    <div class="row center">
      <button @click="$store.dispatch('upgrades/buyUpgrades', { name: upgrade.name, count: 1 })">
        Acheter 1
      </button>
      <button @click="$store.dispatch('upgrades/buyUpgrades', { name: upgrade.name, count: 5 })">
        Acheter 5
      </button>
      <button @click="$store.dispatch('upgrades/buyUpgrades', { name: upgrade.name, count: 10 })">
        Acheter 10
      </button>
    </div>
  </div>
</template>
