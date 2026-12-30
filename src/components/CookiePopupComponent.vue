<script>
const numberFormatter = new Intl.NumberFormat('fr-FR')

const MIN_DELAY_MS = 30_000
const MAX_DELAY_MS = 120_000
const FADE_IN_DURATION_MS = 1_000
const FADE_OUT_DURATION_MS = 5_000
const MIN_PERCENT = 0.05
const MAX_PERCENT = 0.2
const VIEWPORT_MARGIN = 16

export default {
  data() {
    return {
      isVisible: false,
      isClickable: false,
      count: 0,
      affected: 'cookies',
      position: {
        top: '0px',
        left: '0px',
      },
      spawnTimer: null,
      clickableTimer: null,
      hideTimer: null,
    }
  },
  computed: {
    formattedCount() {
      const sign = this.count > 0 ? '+' : ''
      return `${sign}${numberFormatter.format(this.count)}`
    },
  },
  mounted() {
    this.scheduleNextPopup()
  },
  beforeUnmount() {
    this.clearTimers()
  },
  methods: {
    clearTimers() {
      clearTimeout(this.spawnTimer)
      clearTimeout(this.clickableTimer)
      clearTimeout(this.hideTimer)
      this.spawnTimer = null
      this.clickableTimer = null
      this.hideTimer = null
    },
    scheduleNextPopup() {
      clearTimeout(this.spawnTimer)
      const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS)
      this.spawnTimer = setTimeout(() => {
        this.showPopup()
      }, delay)
    },
    generateOffer() {
      const currentCookies = this.$store.state.cookies.cookies
      const currentCps = this.$store.getters['cookies/cookiesPerSecond']

      let affected
      if (currentCookies > 0 && currentCps > 0) {
        affected = Math.random() < 0.5 ? 'cookies' : 'cookies/seconde'
      } else if (currentCps > 0) {
        affected = 'cookies/seconde'
      } else {
        affected = 'cookies'
      }

      const percent = MIN_PERCENT + Math.random() * (MAX_PERCENT - MIN_PERCENT)

      let count
      if (affected === 'cookies') {
        if (currentCookies <= 0) {
          count = 5
        } else {
          const sign = Math.random() < 0.5 ? 1 : -1
          const amount = Math.max(1, Math.round(currentCookies * percent))
          count = sign * amount
        }
      } else {
        const sign = Math.random() < 0.5 ? 1 : -1
        const raw = currentCps * percent
        const amount =
          currentCps < 10
            ? Math.max(0.1, Math.round(raw * 10) / 10)
            : Math.max(1, Math.round(raw))
        count = sign * amount
      }

      this.affected = affected
      this.count = count
    },
    showPopup() {
      this.generateOffer()
      this.isClickable = false
      this.isVisible = true

      this.$nextTick(() => {
        const el = this.$refs.popup
        if (!el) return

        const maxLeft = Math.max(VIEWPORT_MARGIN, window.innerWidth - el.offsetWidth - VIEWPORT_MARGIN)
        const maxTop = Math.max(VIEWPORT_MARGIN, window.innerHeight - el.offsetHeight - VIEWPORT_MARGIN)
        const left = VIEWPORT_MARGIN + Math.random() * (maxLeft - VIEWPORT_MARGIN)
        const top = VIEWPORT_MARGIN + Math.random() * (maxTop - VIEWPORT_MARGIN)

        this.position = {
          left: `${Math.round(left)}px`,
          top: `${Math.round(top)}px`,
        }
      })

      clearTimeout(this.clickableTimer)
      this.clickableTimer = setTimeout(() => {
        this.isClickable = true
      }, FADE_IN_DURATION_MS)

      clearTimeout(this.hideTimer)
      this.hideTimer = setTimeout(() => {
        this.hide()
      }, FADE_IN_DURATION_MS + FADE_OUT_DURATION_MS)
    },
    accepted() {
      if (!this.isVisible || !this.isClickable) return

      if (this.affected === 'cookies') {
        this.$store.commit('cookies/addCookies', this.count)
      } else {
        this.$store.commit('cookies/addCookiesPerSecond', this.count)
      }
      this.hide()
    },
    denied() {
      if (!this.isVisible || !this.isClickable) return
      this.hide()
    },
    hide() {
      if (!this.isVisible) return

      clearTimeout(this.clickableTimer)
      clearTimeout(this.hideTimer)
      this.clickableTimer = null
      this.hideTimer = null
      this.isClickable = false
      this.isVisible = false
      this.scheduleNextPopup()
    },
  },
}
</script>

<template>
  <div
    v-if="isVisible"
    id="cookiepopup"
    ref="popup"
    :class="{ 'not-clickable': !isClickable }"
    :style="position"
  >
    <h3>Utilisation de cookies</h3>
    <p>
      Ce site ne vole pas et ne vend pas tes données t'inquiète pas.
      Par contre cliquer sur "Accepter" t'appliqueras {{ formattedCount }} {{ affected }} instantanément.
      Allez accepte stp.
    </p>
    <button id="accept" @click="accepted">Accepter les cookies</button>
    <button id="deny" @click="denied">Refuser les cookies</button>
  </div>
</template>
