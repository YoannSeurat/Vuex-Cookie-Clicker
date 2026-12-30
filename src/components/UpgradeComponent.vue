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
        <p class="big">{{ formatNumber(upgrade.count ?? 0) }}</p>
        <h3>{{ upgrade.name }}</h3>
      </div>
      <p>{{ upgrade.description }}</p>
      <p>+ {{ formatNumber(upgrade.cookiesPerSecond) }} cookies/seconde</p>
    </div>
    <div class="row center" id="buy-buttons">
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" :count="1"></BuyButton>
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" :count="5"></BuyButton>
      <BuyButton :upgrade-name="upgrade.name" :upgradeCost="upgrade.cost" count="max"></BuyButton>
    </div>
  </div>
</template>
