<template>
  <div class="login-wrapper">
    <div class="login-card-slot">
      <div :class="['login-card', { 'is-shaking': isShaking, 'is-success': isSuccess }]">
        <div
          :class="[
            'card-accent-bar',
            {
              'accent-error': Boolean(errorMsg || emailError || passwordError),
              'accent-valid': isSuccess || (isFormValid && !errorMsg)
            }
          ]"
        ></div>
        <div class="card-body">
          <div class="brand-box">
            <div :class="['brand-icon', { 'brand-success': isSuccess }]">
              <svg v-if="isSuccess" class="brand-check" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span v-else>N</span>
            </div>
            <h2>Nexus HRIS</h2>
            <p>Masuk ke portal administrasi sumber daya manusia</p>
          </div>

          <form @submit.prevent="handleLogin" class="login-form" novalidate>
            <Transition name="banner-slide">
              <div v-if="errorMsg" class="error-banner" role="alert">
                <svg class="alert-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{{ errorMsg }}</span>
              </div>
            </Transition>

          <div :class="['form-field', { 'field-nudge': isShaking && Boolean(emailError) }]">
            <label for="login-email">Email Perusahaan</label>
            <div class="input-wrap">
              <svg
                :class="['input-icon', { 'icon-error': Boolean(emailError), 'icon-valid': touched.email && !emailError && email.trim() }]"
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <input
                id="login-email"
                type="email"
                v-model="email"
                @blur="touched.email = true"
                @input="clearAuthError"
                :class="{ 'is-invalid': emailError, 'is-valid': touched.email && !emailError && email.trim() }"
                :aria-invalid="Boolean(emailError)"
                :aria-describedby="emailError ? 'email-error' : undefined"
                placeholder="admin@nexus.com"
                autocomplete="email"
              />
              <Transition name="pop-check">
                <svg v-if="touched.email && !emailError && email.trim()" class="status-icon valid-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline class="check-path" points="20 6 9 17 4 12"/>
                </svg>
              </Transition>
            </div>
            <Transition name="msg-slide">
              <p v-if="emailError" id="email-error" class="field-error">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{{ emailError }}</span>
              </p>
            </Transition>
          </div>

          <div :class="['form-field', { 'field-nudge': isShaking && Boolean(passwordError) }]">
            <label for="login-password">Kata Sandi</label>
            <div class="input-wrap">
              <svg
                :class="['input-icon', { 'icon-error': Boolean(passwordError), 'icon-valid': touched.password && !passwordError && password.trim().length >= 3 }]"
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input
                id="login-password"
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                @blur="touched.password = true"
                @input="clearAuthError"
                @keyup="checkCapsLock"
                @keydown="checkCapsLock"
                :class="['has-trailing-btn', { 'is-invalid': passwordError, 'is-valid': touched.password && !passwordError && password.trim().length >= 3 }]"
                :aria-invalid="Boolean(passwordError)"
                :aria-describedby="passwordError ? 'password-error' : undefined"
                placeholder="Masukkan kata sandi"
                autocomplete="current-password"
              />
              <button
                type="button"
                class="btn-toggle-pass"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'"
              >
                <Transition name="icon-swap" mode="out-in">
                  <svg v-if="showPassword" key="hide" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                  <svg v-else key="show" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </Transition>
              </button>
            </div>
            <Transition name="msg-slide" mode="out-in">
              <p v-if="passwordError" id="password-error" key="err" class="field-error">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{{ passwordError }}</span>
              </p>
              <p v-else-if="isCapsLockOn" key="caps" class="field-warning">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <span>Caps Lock sedang aktif</span>
              </p>
            </Transition>
          </div>

          <button type="submit" :disabled="isSuccess" :class="['btn-primary', { 'btn-success': isSuccess }]">
            <Transition name="icon-swap" mode="out-in">
              <span v-if="isSuccess" key="ok" class="btn-label-row">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Berhasil, mengalihkan...</span>
              </span>
              <span v-else key="idle" class="btn-label-row">
                <span>Masuk ke Dashboard</span>
              </span>
            </Transition>
          </button>
        </form>

        <div class="login-hints">
          <span>Demo: <strong>admin@nexus.com</strong> / <strong>admin123</strong></span>
          <button type="button" class="btn-fill-demo" @click="fillDemoCredentials">
            Isi Otomatis
          </button>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/stores'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMsg = ref('')
const showPassword = ref(false)
const isCapsLockOn = ref(false)
const isShaking = ref(false)
const isSuccess = ref(false)
let shakeTimer: number | undefined
const touched = reactive({
  email: false,
  password: false
})

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emailError = computed(() => {
  if (!touched.email) return ''
  const val = email.value.trim()
  if (!val) return 'Email perusahaan wajib diisi.'
  if (!emailPattern.test(val)) return 'Format email tidak valid (contoh: nama@perusahaan.com).'
  return ''
})

const passwordError = computed(() => {
  if (!touched.password) return ''
  const val = password.value.trim()
  if (!val) return 'Kata sandi wajib diisi.'
  if (val.length < 3) return 'Kata sandi minimal 3 karakter.'
  return ''
})

const isFormValid = computed(() => {
  return emailPattern.test(email.value.trim()) && password.value.trim().length >= 3
})

const triggerShake = () => {
  if (shakeTimer) {
    window.clearTimeout(shakeTimer)
  }
  isShaking.value = false
  requestAnimationFrame(() => {
    isShaking.value = true
    shakeTimer = window.setTimeout(() => {
      isShaking.value = false
    }, 390)
  })
}

const clearAuthError = () => {
  if (errorMsg.value) {
    errorMsg.value = ''
  }
}

const checkCapsLock = (e: KeyboardEvent) => {
  if (typeof e.getModifierState === 'function') {
    isCapsLockOn.value = e.getModifierState('CapsLock')
  }
}

const fillDemoCredentials = () => {
  email.value = 'admin@nexus.com'
  password.value = 'admin123'
  touched.email = true
  touched.password = true
  errorMsg.value = ''
}

const handleLogin = () => {
  if (isSuccess.value) return
  touched.email = true
  touched.password = true

  if (emailError.value || passwordError.value) {
    errorMsg.value = 'Periksa kembali kolom yang ditandai merah sebelum masuk.'
    triggerShake()
    return
  }

  const cleanEmail = email.value.trim().toLowerCase()
  const cleanPass = password.value.trim()

  const isValidAdmin = cleanEmail === 'admin@nexus.com' && cleanPass === 'admin123'
  const isValidDemo = cleanEmail === 'abc@gmail.com' && cleanPass === 'abc'

  if (isValidAdmin || isValidDemo) {
    errorMsg.value = ''
    isSuccess.value = true
    login()
    window.setTimeout(() => {
      router.push('/')
    }, 380)
  } else {
    errorMsg.value = 'Email atau kata sandi tidak sesuai. Pastikan akun Anda terdaftar.'
    triggerShake()
  }
}
</script>

<style scoped>
@keyframes cardEntrance {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes cardShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

@keyframes fieldNudge {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-2px); }
}

@keyframes checkDraw {
  from {
    stroke-dashoffset: 24;
  }
  to {
    stroke-dashoffset: 0;
  }
}

.login-wrapper {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-main);
  padding: 16px;
}

.login-card-slot {
  width: 100%;
  max-width: 400px;
  animation: cardEntrance 0.28s ease-out;
}

.login-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  width: 100%;
  border-radius: var(--radius-card);
  overflow: hidden;
  transition: border-color 0.25s ease;
}

.login-card.is-shaking {
  animation: cardShake 0.38s cubic-bezier(0.36, 0.07, 0.19, 0.97);
}

.login-card.is-success {
  border-color: var(--badge-green-text);
}

.card-accent-bar {
  height: 3px;
  background-color: var(--primary);
  transition: background-color 0.25s ease;
}

.card-accent-bar.accent-error {
  background-color: var(--badge-red-text);
}

.card-accent-bar.accent-valid {
  background-color: var(--badge-green-text);
}

.card-body {
  padding: 28px;
}

.brand-box {
  text-align: center;
  margin-bottom: 24px;
}

.brand-icon {
  width: 44px;
  height: 44px;
  background-color: var(--primary);
  color: #ffffff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  margin: 0 auto 12px;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.brand-icon.brand-success {
  background-color: var(--badge-green-text);
  transform: scale(1.06);
}

.brand-check {
  stroke-dasharray: 24;
  stroke-dashoffset: 0;
  animation: checkDraw 0.25s ease-out;
}

.brand-box h2 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 4px;
  letter-spacing: -0.01em;
}

.brand-box p {
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.4;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-field.field-nudge {
  animation: fieldNudge 0.3s ease-in-out;
}

.form-field label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 11px;
  color: var(--text-muted);
  pointer-events: none;
  transition: color 0.18s ease, transform 0.18s ease;
}

.input-wrap:focus-within .input-icon {
  color: var(--primary);
  transform: scale(1.06);
}

.input-icon.icon-error {
  color: var(--badge-red-text);
}

.input-icon.icon-valid {
  color: var(--badge-green-text);
}

.input-wrap input {
  width: 100%;
  padding: 9px 36px 9px 36px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.input-wrap input:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
}

.input-wrap input.is-invalid {
  border-color: var(--badge-red-text);
  background-color: var(--bg-card);
}

.input-wrap input.is-valid {
  border-color: var(--badge-green-text);
}

.status-icon {
  position: absolute;
  right: 11px;
  pointer-events: none;
}

.valid-icon {
  color: var(--badge-green-text);
}

.check-path {
  stroke-dasharray: 24;
  stroke-dashoffset: 0;
  animation: checkDraw 0.24s ease-out;
}

.btn-toggle-pass {
  position: absolute;
  right: 8px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.btn-toggle-pass:hover {
  background-color: var(--bg-subtle);
  color: var(--text-main);
}

.field-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 500;
  color: var(--badge-red-text);
  margin: 0;
}

.field-warning {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 500;
  color: var(--badge-yellow-text);
  margin: 0;
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  min-height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-btn);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 6px;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-hover);
  transform: translateY(-1px);
}

.btn-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.btn-primary.btn-success {
  background-color: var(--badge-green-text);
  cursor: default;
}

.btn-label-row {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.error-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
  border: 1px solid rgba(220, 38, 38, 0.2);
  border-left: 3px solid var(--badge-red-text);
  padding: 10px 12px;
  border-radius: var(--radius-input);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}

.alert-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.login-hints {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--text-muted);
  flex-wrap: wrap;
}

.btn-fill-demo {
  background-color: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-main);
  border-radius: var(--radius-btn);
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

.btn-fill-demo:hover {
  border-color: var(--primary);
  color: var(--primary);
  transform: translateY(-1px);
}

.banner-slide-enter-active,
.banner-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.banner-slide-enter-from,
.banner-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.msg-slide-enter-active,
.msg-slide-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.msg-slide-enter-from,
.msg-slide-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.pop-check-enter-active,
.pop-check-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.pop-check-enter-from,
.pop-check-leave-to {
  opacity: 0;
  transform: scale(0.75);
}

.icon-swap-enter-active,
.icon-swap-leave-active {
  transition: opacity 0.14s ease, transform 0.14s ease;
}

.icon-swap-enter-from,
.icon-swap-leave-to {
  opacity: 0;
  transform: scale(0.85);
}
</style>