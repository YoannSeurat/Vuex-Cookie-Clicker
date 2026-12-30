<script setup>
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useStore } from 'vuex'

import Cookies from './components/CookiesComponent.vue'
import CookiesPerSecond from './components/CookiesPerSecondComponent.vue'
import Upgrade from './components/UpgradeComponent.vue'
import CookiePopup from './components/CookiePopupComponent.vue'

const cookieImage = `${import.meta.env.BASE_URL}cookie.png`
const evilBernardImage = `${import.meta.env.BASE_URL}evil-bernard-arnault.jpg`

const store = useStore()

watch(
  () => store.getters['upgrades/hasBernardArnault'],
  (hasBernard) => {
    document.body.classList.toggle('evil-bernard', hasBernard)
    if (hasBernard) {
      document.body.style.backgroundImage = `url("${evilBernardImage}")`
    } else {
      document.body.style.removeProperty('background-image')
    }
  },
  { immediate: true },
)

watch(
  () => store.getters['upgrades/visibleUpgrades'].length,
  async (newCount, oldCount) => {
    if (newCount > oldCount) {
      await nextTick()
      const cards = document.querySelectorAll('.upgrade')
      const lastCard = cards[cards.length - 1]
      if (lastCard) {
        lastCard.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  },
)

onMounted(() => {
  store.dispatch('cookies/startAutoProduction')
})
onBeforeUnmount(() => {
  store.dispatch('cookies/stopAutoProduction')
  document.body.classList.remove('evil-bernard')
  document.body.style.removeProperty('background-image')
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
  <button id="reset-button" @click="handleReset">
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

  <CookiePopup />
</template>
