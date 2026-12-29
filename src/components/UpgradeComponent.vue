<script>
import BuyButton from './BuyButtonComponent.vue'

const numberFormatter = new Intl.NumberFormat('fr-FR')

export default {
  components: {
    BuyButton,
  },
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
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" :count="1"></BuyButton>
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" :count="5"></BuyButton>
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" :count="10"></BuyButton>
    </div>
  </div>
</template>
