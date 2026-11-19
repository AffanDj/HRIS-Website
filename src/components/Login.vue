<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="brand-box">
        <div class="brand-icon">N</div>
        <h2>Nexus HRIS</h2>
        <p>Masuk ke portal administrasi sumber daya manusia</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div v-if="errorMsg" class="error-banner">
          {{ errorMsg }}
        </div>

        <div class="form-field">
          <label>Email Perusahaan</label>
          <input 
            type="email" 
            v-model="email" 
            placeholder="admin@nexus.com" 
            required 
            autocomplete="email"
          />
        </div>
        
        <div class="form-field">
          <label>Kata Sandi</label>
          <input 
            type="password" 
            v-model="password" 
            placeholder="••••••••" 
            required 
            autocomplete="current-password"
          />
        </div>

        <button type="submit" class="btn-primary">
          Masuk ke Dashboard
        </button>
      </form>
      
      <div class="login-hints">
        <span>Kredensial demo: <strong>admin@nexus.com</strong> / <strong>admin123</strong></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/stores'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMsg = ref('')

const handleLogin = () => {
  const cleanEmail = email.value.trim().toLowerCase()
  const cleanPass = password.value.trim()

  const isValidAdmin = cleanEmail === 'admin@nexus.com' && cleanPass === 'admin123'
  const isValidDemo = cleanEmail === 'abc@gmail.com' && cleanPass === 'abc'

  if (isValidAdmin || isValidDemo) {
    errorMsg.value = ''
    login()
    router.push('/')
  } else {
    errorMsg.value = 'Email atau password yang Anda masukkan tidak sesuai.'
  }
}
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-main);
  padding: 16px;
}

.login-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  width: 100%;
  max-width: 380px;
  padding: 32px 28px;
  border-radius: var(--radius-card);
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

.form-field label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.form-field input {
  padding: 9px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease;
}

.form-field input:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: var(--radius-btn);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 6px;
  transition: background-color 0.15s ease;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.error-banner {
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
  padding: 8px 12px;
  border-radius: var(--radius-input);
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

.login-hints {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
  text-align: center;
  font-size: 11px;
  color: var(--text-muted);
}
</style>