<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useStore } from 'vuex'

import Cookies from './components/CookiesComponent.vue'
import CookiesPerSecond from './components/CookiesPerSecondComponent.vue'
import Upgrade from './components/UpgradeComponent.vue'

const cookieImage = `${import.meta.env.BASE_URL}cookie.png`

const store = useStore()

onMounted(() => {
  store.dispatch('cookies/startAutoProduction')
})
onBeforeUnmount(() => {
  store.dispatch('cookies/stopAutoProduction')
})

const handleCookieKeydown = (event) => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault()
  }
}

const handleReset = () => {
  if (window.confirm('Voulez-vous vraiment perdre tous vos cookies et votre progression ?')) {
    store.dispatch('resetProgress')
  }
}
</script>

<template>
  <button class="reset-button" @click="handleReset">
    Recommencer à zéro
  </button>

  <h1>Cookie Clicker</h1>

  <div class="sticky">
    <div class="row center">
      <Cookies class="strong" />
      <p>cookies</p>
    </div>

    <div class="row center">
      <CookiesPerSecond />
      <p>cookies/seconde</p>
    </div>
  </div>

  <button class="transparent" @click="$store.commit('cookies/addCookie')" @keydown="handleCookieKeydown">
    <img :src="cookieImage" alt="cookie"/>
  </button>

  <br /><br />

  <Upgrade v-for="upgrade in $store.getters['upgrades/visibleUpgrades']" :key="upgrade.name" :upgrade="upgrade" />
</template>
