<script>
const numberFormatter = new Intl.NumberFormat('fr-FR')

export default {
  props: {
    upgradeName: {
      type: String,
      required: true
    },
    upgradeCost: {
      type: Number,
      required: true,
    },
    count: {
      type: Number,
      required: true,
    },
  },
  computed: {
    canAfford() {
      return this.$store.state.cookies.cookies >= this.upgradeCost * this.count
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
  <button :disabled="!canAfford" @click="$store.dispatch('upgrades/buyUpgrades', { name: upgradeName, count: count })">
    Acheter {{ count }}
    <br>
    ({{ formatNumber(upgradeCost*count) }} cookies)
  </button>
</template>
