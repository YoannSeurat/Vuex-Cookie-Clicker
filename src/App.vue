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
</script>

<template>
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

  <Upgrade v-for="upgrade in $store.state.upgrades.upgrades" :key="upgrade.name" :upgrade="upgrade" />
</template>
