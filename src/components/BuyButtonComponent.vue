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
      type: [Number, String],
      required: true,
    },
  },
  computed: {
    isMax() {
      return this.count === 'max'
    },
    effectiveCount() {
      if (this.isMax) {
        return Math.floor(this.$store.state.cookies.cookies / this.upgradeCost)
      }
      return this.count
    },
    totalCost() {
      return this.upgradeCost * this.effectiveCount
    },
    canAfford() {
      return this.effectiveCount > 0 && this.$store.state.cookies.cookies >= this.totalCost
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
  <button :disabled="!canAfford" @click="$store.dispatch('upgrades/buyUpgrades', { name: upgradeName, count: effectiveCount })">
    <template v-if="isMax">
      Acheter max ({{ formatNumber(effectiveCount) }})
    </template>
    <template v-else>
      Acheter {{ formatNumber(effectiveCount) }}
    </template>
    <br>
    ({{ formatNumber(totalCost) }} cookies)
  </button>
</template>
