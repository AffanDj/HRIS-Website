<template>
  <div class="detail-container" v-if="employee">
    <div class="top-nav-bar">
      <div class="nav-breadcrumbs">
        <button class="btn-back" @click="router.back()" aria-label="Kembali ke daftar karyawan">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Kembali</span>
        </button>
        <span class="crumb-separator">/</span>
        <span class="crumb-link" @click="router.push('/DataKaryawan')">Data Karyawan</span>
        <span class="crumb-separator">/</span>
        <span class="crumb-active">{{ employee.name }}</span>
      </div>
      <div class="nav-actions">
        <button class="btn-secondary" @click="handleEditPrompt">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
          <span>Perbarui Data</span>
        </button>
      </div>
    </div>

    <div class="profile-hero">
      <div class="hero-avatar">{{ getInitials(employee.name) }}</div>
      <div class="hero-main">
        <div class="hero-title-row">
          <h2>{{ employee.name }}</h2>
          <span :class="['badge-status', getStatusClass(employee.status)]">{{ employee.status }}</span>
        </div>
        <p class="hero-meta">{{ employee.position }} di Departemen {{ employee.department }}</p>
        <div class="hero-tags">
          <span class="id-tag">ID: NXS-{{ String(employee.id).padStart(4, '0') }}</span>
          <span class="email-tag">{{ employee.email }}</span>
        </div>
      </div>
    </div>

    <div class="tab-strip">
      <button 
        :class="['tab-link', { active: activeTab === 'pribadi' }]" 
        @click="activeTab = 'pribadi'"
      >
        Informasi Karyawan
      </button>
      <button 
        :class="['tab-link', { active: activeTab === 'kehadiran' }]" 
        @click="activeTab = 'kehadiran'"
      >
        Riwayat Kehadiran ({{ employeeAttendance.length }})
      </button>
      <button 
        :class="['tab-link', { active: activeTab === 'cuti' }]" 
        @click="activeTab = 'cuti'"
      >
        Pengajuan Cuti ({{ employeeLeaves.length }})
      </button>
      <button 
        :class="['tab-link', { active: activeTab === 'payroll' }]" 
        @click="activeTab = 'payroll'"
      >
        Kompensasi & Payroll
      </button>
    </div>

    <div class="tab-card">
      <div v-if="activeTab === 'pribadi'" class="tab-section">
        <div class="section-heading">
          <h3>Detail Kepegawaian & Kontak</h3>
          <p>Data administratif resmi yang tercatat di basis data HR.</p>
        </div>

        <div class="data-grid">
          <div class="data-item">
            <span class="data-label">Nama Lengkap</span>
            <span class="data-value">{{ employee.name }}</span>
          </div>
          <div class="data-item">
            <span class="data-label">Alamat Email</span>
            <span class="data-value">{{ employee.email }}</span>
          </div>
          <div class="data-item">
            <span class="data-label">Departemen</span>
            <span class="data-value">{{ employee.department }}</span>
          </div>
          <div class="data-item">
            <span class="data-label">Posisi / Jabatan</span>
            <span class="data-value">{{ employee.position }}</span>
          </div>
          <div class="data-item">
            <span class="data-label">Status Kepegawaian</span>
            <span class="data-value">{{ employee.status }}</span>
          </div>
          <div class="data-item">
            <span class="data-label">Tanggal Bergabung</span>
            <span class="data-value">12 Januari 2024</span>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'kehadiran'" class="tab-section">
        <div class="section-heading">
          <h3>Log Absensi Tercatat</h3>
          <p>Catatan waktu masuk dan kepulangan kerja karyawan.</p>
        </div>

        <div class="table-responsive" v-if="employeeAttendance.length > 0">
          <table class="detail-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Lokasi</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="log in employeeAttendance" :key="log.id">
                <td><strong>{{ log.date }}</strong></td>
                <td>{{ log.checkIn }}</td>
                <td>{{ log.checkOut || 'Belum Clock Out' }}</td>
                <td>{{ log.location }}</td>
                <td>
                  <span :class="['badge-status', log.status === 'Tepat Waktu' ? 'status-active' : 'status-inactive']">
                    {{ log.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="empty-tab-state">
          Belum ada catatan absensi yang tercatat untuk karyawan ini.
        </div>
      </div>

      <div v-else-if="activeTab === 'cuti'" class="tab-section">
        <div class="section-heading">
          <h3>Riwayat Permohonan Cuti</h3>
          <p>Daftar permohonan izin atau cuti yang pernah diajukan.</p>
        </div>

        <div class="table-responsive" v-if="employeeLeaves.length > 0">
          <table class="detail-table">
            <thead>
              <tr>
                <th>Jenis Cuti</th>
                <th>Rentang Tanggal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="req in employeeLeaves" :key="req.id">
                <td><strong>{{ req.type }}</strong></td>
                <td>{{ req.dateRange }}</td>
                <td>
                  <span :class="['badge-status', getLeaveStatusClass(req.status)]">
                    {{ req.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="empty-tab-state">
          Belum pernah mengajukan cuti di sistem.
        </div>
      </div>

      <div v-else class="empty-tab-state">
        Modul payroll dan slip gaji digital sedang disiapkan untuk pembaruan berikutnya.
      </div>
    </div>
  </div>

  <div v-else class="error-container">
    <div class="error-card">
      <div class="error-code">404</div>
      <h3>Data Karyawan Tidak Ditemukan</h3>
      <p>Data karyawan yang dicari mungkin telah dihapus atau tautan tidak valid.</p>
      <button class="btn-primary" @click="router.push('/DataKaryawan')">
        Kembali ke Daftar Karyawan
      </button>
    </div>
  </div>

    <div v-if="isModalOpen" class="modal-backdrop modal-enter" @click.self="isModalOpen = false">
      <div class="modal-dialog">
        <div class="modal-accent-bar"></div>
        
        <div class="modal-head">
          <div class="modal-head-text">
            <h4 class="modal-title">
              <span class="modal-title-icon icon-mode-edit">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </span>
              Edit Data Karyawan
            </h4>
            <p class="modal-subtitle">
              Perbarui informasi dan kredensial karyawan
            </p>
          </div>
          <button class="btn-close-modal" @click="isModalOpen = false" aria-label="Tutup">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="modal-spotlight">
          <div class="spotlight-content">
            <div class="spotlight-avatar">{{ getInitials(newEmp.name) }}</div>
            <div class="spotlight-meta">
              <div class="spotlight-name">{{ newEmp.name || 'Nama Karyawan' }}</div>
              <div class="spotlight-desc">{{ newEmp.position || 'Posisi' }} &bull; {{ newEmp.department || 'Departemen' }}</div>
            </div>
            <span class="spotlight-badge" :class="getStatusClass(newEmp.status || 'Aktif')">
              {{ newEmp.status || 'Aktif' }}
            </span>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="modal-form">
          <div class="form-section-title">Informasi Pribadi</div>

          <div class="form-field">
            <label>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Nama Lengkap
            </label>
            <div class="input-wrap">
              <svg class="input-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input type="text" v-model="newEmp.name" placeholder="Contoh: Budi Santoso" required />
            </div>
          </div>

          <div class="form-field">
            <label>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              Email Perusahaan
            </label>
            <div class="input-wrap">
              <svg class="input-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <input type="email" v-model="newEmp.email" placeholder="budi@nexus.com" required />
            </div>
          </div>

          <div class="form-section-title">Penugasan & Peran</div>

          <div class="form-row">
            <div class="form-field">
              <label>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                Posisi / Jabatan
              </label>
              <div class="input-wrap">
                <svg class="input-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                <input type="text" v-model="newEmp.position" placeholder="Frontend Developer" required />
              </div>
            </div>

            <div class="form-field">
              <label>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>
                Departemen
              </label>
              <div class="input-wrap">
                <svg class="input-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>
                <select v-model="newEmp.department" required>
                  <option value="Engineering">Engineering</option>
                  <option value="Product">Product</option>
                  <option value="Design">Design</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-field">
            <label>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>
              Status Kerja
            </label>
            <div class="input-wrap">
              <svg class="input-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              <select v-model="newEmp.status" required>
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
                <option value="Resign">Resign</option>
              </select>
            </div>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-secondary" @click="isModalOpen = false">Batal</button>
            <button type="submit" class="btn-primary">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </form>
      </div>
    </div>

</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Employees, AttendanceLogs, leaveRequests } from '@/stores'

const route = useRoute()
const router = useRouter()
const activeTab = ref('pribadi')
const employeeId = Number(route.params.id)
const isModalOpen = ref(false)

const employee = computed(() => {
  return Employees.value.find(emp => emp.id === employeeId)
})

const newEmp = ref<{
  name: string
  email: string
  position: string
  department: string
  status: string
}>({
  name: '',
  email: '',
  position: '',
  department: 'Engineering',
  status: 'Aktif'
})

const employeeAttendance = computed(() => {
  if (!employee.value) return []
  return AttendanceLogs.value.filter(log => log.name === employee.value?.name)
})

const employeeLeaves = computed(() => {
  if (!employee.value) return []
  return leaveRequests.value.filter(leave => leave.name === employee.value?.name)
})

const getInitials = (name?: string): string => {
  if (!name) return 'K'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]
  if (!first) return 'K'
  if (parts.length === 1) return first.slice(0, 2).toUpperCase()
  const second = parts[1]
  const secondChar = second && second[0] ? second[0] : ''
  const firstChar = first[0] || 'K'
  return (firstChar + secondChar).toUpperCase()
}

const getStatusClass = (status: string) => {
  const s = status.toLowerCase()
  if (s === 'aktif') return 'status-active'
  if (s === 'cuti') return 'status-leave'
  return 'status-inactive'
}

const getLeaveStatusClass = (status: string) => {
  const s = status.toLowerCase()
  if (s === 'disetujui') return 'status-active'
  if (s === 'menunggu') return 'status-leave'
  return 'status-inactive'
}

const handleEditPrompt = () => {
  if (employee.value) {
    newEmp.value = {
      name: employee.value.name,
      email: employee.value.email,
      position: employee.value.position,
      department: employee.value.department,
      status: employee.value.status
    }
    isModalOpen.value = true
  }
}

const handleSubmit = () => {
  const target = Employees.value.find(e => e.id === employeeId)
  if (target) {
    target.name = newEmp.value.name || ''
    target.email = newEmp.value.email || ''
    target.position = newEmp.value.position || ''
    target.department = newEmp.value.department || ''
    target.status = newEmp.value.status || 'Aktif'
  }
  isModalOpen.value = false
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isModalOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.detail-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}


.top-nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.nav-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-muted);
}

.btn-back {
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-btn);
  padding: 6px 12px;
  color: var(--text-main);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
}

.btn-back:hover {
  background-color: var(--bg-subtle);
  border-color: var(--primary);
}

.crumb-separator {
  color: var(--border-color);
}

.crumb-link {
  cursor: pointer;
  color: var(--text-muted);
}

.crumb-link:hover {
  color: var(--primary);
  text-decoration: underline;
}

.crumb-active {
  color: var(--text-main);
  font-weight: 600;
}

.btn-secondary {
  background-color: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-main);
  border-radius: var(--radius-btn);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
}

.btn-secondary:hover {
  background-color: var(--bg-subtle);
}


.profile-hero {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.hero-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: var(--primary);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  flex-shrink: 0;
}

.hero-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.hero-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-title-row h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
}

.hero-meta {
  font-size: 13px;
  color: var(--text-muted);
}

.hero-tags {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
}

.id-tag {
  font-family: monospace;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
}

.email-tag {
  font-size: 12px;
  color: var(--text-muted);
}


.badge-status {
  display: inline-block;
  padding: 3px 10px;
  border-radius: var(--radius-btn);
  font-size: 11px;
  font-weight: 600;
}

.status-active {
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
}

.status-leave {
  background-color: var(--badge-yellow-bg);
  color: var(--badge-yellow-text);
}

.status-inactive {
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
}


.tab-strip {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--border-color);
  overflow-x: auto;
}

.tab-link {
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.tab-link:hover {
  color: var(--text-main);
}

.tab-link.active {
  color: var(--primary);
  border-bottom-color: var(--primary);
  font-weight: 600;
}

.tab-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 24px;
}

.section-heading {
  margin-bottom: 20px;
}

.section-heading h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.section-heading p {
  font-size: 12px;
  color: var(--text-muted);
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.data-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
}

.data-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.data-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
}

.table-responsive {
  overflow-x: auto;
}

.detail-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

.detail-table th {
  background-color: var(--bg-subtle);
  padding: 10px 14px;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 12px;
  border-bottom: 1px solid var(--border-color);
}

.detail-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-main);
}

.empty-tab-state {
  text-align: center;
  padding: 36px 16px;
  color: var(--text-muted);
  font-size: 13px;
  font-style: italic;
}

.error-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
}

.error-card {
  text-align: center;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 40px;
  max-width: 420px;
}

.error-code {
  font-size: 48px;
  font-weight: 800;
  color: var(--border-color);
  line-height: 1;
  margin-bottom: 12px;
}

.error-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 6px;
}

.error-card p {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 20px;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 16px;
}

.modal-backdrop.modal-enter .modal-dialog {
  animation: modalSlideIn 0.2s ease-out;
}

.modal-dialog {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  width: 100%;
  max-width: 500px;
  overflow: hidden;
}

.modal-accent-bar {
  height: 3px;
  background-color: var(--primary);
  border-radius: var(--radius-card) var(--radius-card) 0 0;
}

.modal-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.modal-head-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.modal-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
}

.modal-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  flex-shrink: 0;
}

.icon-mode-edit {
  background-color: var(--badge-blue-bg);
  color: var(--badge-blue-text);
}

.modal-subtitle {
  font-size: 12px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.4;
}

.btn-close-modal {
  background-color: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  cursor: pointer;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.btn-close-modal:hover {
  background-color: var(--bg-subtle);
  color: var(--text-main);
}

.modal-spotlight {
  padding: 12px 20px;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-subtle);
}

.spotlight-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.spotlight-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: var(--badge-blue-bg);
  color: var(--badge-blue-text);
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.spotlight-meta {
  flex: 1;
  min-width: 0;
}

.spotlight-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spotlight-desc {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 1px;
}

.spotlight-badge {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: var(--radius-btn);
  font-weight: 600;
  flex-shrink: 0;
}

.modal-form {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-section-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  padding-bottom: 4px;
  border-bottom: 1px solid var(--border-color);
  margin-top: 2px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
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
  display: flex;
  align-items: center;
  gap: 5px;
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
}

.input-wrap input,
.input-wrap select {
  width: 100%;
  padding: 8px 12px 8px 36px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input-wrap input:focus,
.input-wrap select:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.12);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

.btn-secondary {
  background-color: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-main);
  border-radius: var(--radius-btn);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-secondary:hover {
  background-color: var(--bg-subtle);
  transform: scale(1.02);
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-btn);
  padding: 8px 20px;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .data-grid {
    grid-template-columns: 1fr;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>