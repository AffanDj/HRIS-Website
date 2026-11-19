<template>
  <div class="settings-wrapper">
    <div class="settings-card">
      <div class="card-header">
        <h4>Profil Administrator</h4>
        <p>Pengaturan akun dan kredensial akses HRD yang sedang aktif.</p>
      </div>
      <div class="card-body">
        <div class="profile-hero-row">
          <div class="avatar-large">AD</div>
          <div class="profile-details">
            <h3>Affan Djafar</h3>
            <p>Super Admin HRD &bull; admin@nexus.com</p>
          </div>
        </div>

        <form @submit.prevent="handleUpdatePassword" class="password-form">
          <div class="form-row">
            <div class="form-group">
              <label>Password Saat Ini</label>
              <input 
                type="password" 
                v-model="oldPassword" 
                placeholder="Masukkan password lama" 
              />
            </div>
            <div class="form-group">
              <label>Password Baru</label>
              <input 
                type="password" 
                v-model="newPassword" 
                placeholder="Masukkan password baru" 
              />
            </div>
          </div>
          <div class="form-actions">
            <button 
              type="submit" 
              class="btn-primary" 
              :disabled="!oldPassword || !newPassword"
            >
              Simpan Password Baru
            </button>
          </div>
        </form>
      </div>
    </div>

    <div class="settings-card">
      <div class="card-header">
        <h4>Tampilan & Tema Visual</h4>
        <p>Sesuaikan mode antarmuka agar nyaman di mata saat bekerja.</p>
      </div>
      <div class="card-body">
        <div class="setting-row">
          <div class="setting-info">
            <strong>Mode Gelap (Dark Mode)</strong>
            <span>Gunakan palet warna gelap untuk mengurangi ketegangan mata di ruangan minim cahaya.</span>
          </div>
          <label class="switch-toggle" aria-label="Toggle mode gelap">
            <input type="checkbox" v-model="isDarkMode" @change="toggleDarkMode" />
            <span class="slider-round"></span>
          </label>
        </div>
      </div>
    </div>

    <div class="settings-card danger-card">
      <div class="card-header">
        <h4 class="text-danger">Penyimpanan & Pengaturan Lanjut</h4>
        <p>Pengelolaan data lokal peramban untuk keperluan demonstrasi atau uji coba.</p>
      </div>
      <div class="card-body">
        <div class="setting-row">
          <div class="setting-info">
            <strong>Kembalikan ke Data Bawaan (Factory Reset)</strong>
            <span>Hapus seluruh perubahan absensi, cuti, dan karyawan di penyimpanan lokal browser.</span>
          </div>
          <button type="button" class="btn-danger-outline" @click="handleFactoryReset">
            Reset Data Lokal
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const oldPassword = ref('')
const newPassword = ref('')
const isDarkMode = ref(false)

onMounted(() => {
  const savedTheme = localStorage.getItem('nexus_theme')
  if (savedTheme === 'dark' || document.body.classList.contains('dark-mode')) {
    isDarkMode.value = true
    document.body.classList.add('dark-mode')
  }
})

const toggleDarkMode = () => {
  if (isDarkMode.value) {
    document.body.classList.add('dark-mode')
    localStorage.setItem('nexus_theme', 'dark')
  } else {
    document.body.classList.remove('dark-mode')
    localStorage.setItem('nexus_theme', 'light')
  }
}

const handleUpdatePassword = () => {
  alert('Password akun administrator berhasil diperbarui.')
  oldPassword.value = ''
  newPassword.value = ''
}

const handleFactoryReset = () => {
  if (confirm('Apakah Anda yakin ingin menghapus data lokal dan mengembalikan sistem ke data awal?')) {
    localStorage.clear()
    window.location.reload()
  }
}
</script>

<style scoped>
.settings-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
}

.settings-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  overflow: hidden;
}

.danger-card {
  border-color: rgba(220, 38, 38, 0.3);
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-subtle);
}

.card-header h4 {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.card-header p {
  font-size: 12px;
  color: var(--text-muted);
}

.text-danger {
  color: #dc2626 !important;
}

.card-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-hero-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.avatar-large {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: var(--primary);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  flex-shrink: 0;
}

.profile-details h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.profile-details p {
  font-size: 12px;
  color: var(--text-muted);
}

.password-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.form-group input {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
}

.form-group input:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.setting-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.setting-info strong {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
}

.setting-info span {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.4;
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-btn);
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  transition: background-color 0.15s ease;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-hover);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-danger-outline {
  background-color: transparent;
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.4);
  padding: 8px 16px;
  border-radius: var(--radius-btn);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.btn-danger-outline:hover {
  background-color: var(--badge-red-bg);
  border-color: transparent;
}

.switch-toggle {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
}

.switch-toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider-round {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: var(--border-color);
  border-radius: 24px;
  transition: background-color 0.2s ease;
}

.slider-round::before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: #ffffff;
  border-radius: 50%;
  transition: transform 0.2s ease;
}

input:checked + .slider-round {
  background-color: var(--primary);
}

input:checked + .slider-round::before {
  transform: translateX(20px);
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  .setting-row {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
