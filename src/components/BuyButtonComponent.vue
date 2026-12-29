<script>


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
}
</script>

<template>
  <button :disabled="!canAfford" @click="$store.dispatch('upgrades/buyUpgrades', { name: upgradeName, count: count })">
    Acheter {{ count }}
  </button>
</template>
