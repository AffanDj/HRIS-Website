<template>
  <div class="attendance-page">
    <div class="filter-card">
      <div class="card-title-area">
        <h3>Log Kehadiran Karyawan</h3>
        <p v-if="selectedDate === today">Merekam riwayat clock in dan clock out seluruh karyawan hari ini.</p>
        <p v-else>Merekam riwayat clock in dan clock out karyawan pada tanggal {{ selectedDate }}.</p>
      </div>

      <div class="filter-controls">
        <div class="filter-input-wrap search-wrap">
          <svg class="icon-search" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Cari nama karyawan..." 
            class="input-control input-with-icon" 
          />
        </div>

        <div class="dropdown-wrapper">
          <button 
            type="button" 
            class="input-control select-toggle" 
            @click="isDropdownOpen = !isDropdownOpen"
            aria-label="Pilih filter departemen"
          >
            <span class="select-text">{{ getLabel() }}</span>
            <div class="toggle-icons">
              <span 
                v-if="selectedDepartment.length > 0" 
                class="btn-clear" 
                @click.stop="clearSelection" 
                title="Hapus filter"
              >
                &times;
              </span>
              <svg :class="['caret-icon', { 'is-open': isDropdownOpen }]" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </button>

          <div v-if="isDropdownOpen" class="dropdown-panel">
            <label v-for="dept in departments" :key="dept.value" class="dropdown-check-item">
              <input type="checkbox" :value="dept.value" v-model="selectedDepartment" />
              <span>{{ dept.label }}</span>
            </label>
          </div>
        </div>

        <div class="filter-input-wrap">
          <input type="date" v-model="selectedDate" class="input-control date-input" />
        </div>
      </div>
    </div>

    <div v-if="filteredLogs.length > 0" class="timeline-list">
      <div v-for="log in filteredLogs" :key="log.id" class="timeline-row">
        <div :class="['timeline-indicator', log.status === 'Tepat Waktu' ? 'dot-on-time' : 'dot-late']"></div>
        <div class="log-card">
          <div class="log-card-header">
            <div class="log-user-meta">
              <span class="user-fullname">{{ log.name }}</span>
              <span class="user-dept">{{ log.department }}</span>
            </div>
            <span :class="['badge-status', log.status === 'Tepat Waktu' ? 'status-active' : 'status-inactive']">
              {{ log.status }}
            </span>
          </div>

          <div class="log-details-strip">
            <div class="info-stat">
              <span class="stat-name">Clock In</span>
              <span class="stat-digit text-green">{{ log.checkIn }}</span>
            </div>
            <div class="strip-divider"></div>
            <div class="info-stat">
              <span class="stat-name">Clock Out</span>
              <span class="stat-digit">{{ log.checkOut || '--:--' }}</span>
            </div>
            <div class="strip-divider"></div>
            <div class="info-stat">
              <span class="stat-name">Lokasi Kerja</span>
              <span class="stat-digit stat-location">{{ log.location }}</span>
            </div>
            <div class="strip-action">
              <button class="btn-edit" @click="openEditModal(log)">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-timeline">
      <p>Tidak ada catatan kehadiran yang sesuai dengan filter pada tanggal {{ selectedDate }}.</p>
    </div>

    <div v-if="isEditModalOpen" class="modal-backdrop" @click.self="isEditModalOpen = false">
      <div class="modal-dialog">
        <div class="modal-accent-bar"></div>
        <div class="modal-head">
          <div class="modal-title-group">
            <h4>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Koreksi Data Absensi
            </h4>
            <p class="modal-subtitle">Perbaiki catatan kehadiran karyawan</p>
          </div>
          <button class="btn-close-modal" @click="isEditModalOpen = false" aria-label="Tutup">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form @submit.prevent="saveEditedLog" class="modal-form">
          <div class="form-field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Tanggal Absensi
            </label>
            <input type="date" v-model="editForm.date" required />
          </div>

          <div class="form-section-label"><span>Jam Kerja</span></div>

          <div class="form-row">
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Waktu Clock In
              </label>
              <input type="time" v-model="editForm.checkIn" required />
            </div>
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Waktu Clock Out
              </label>
              <input type="time" v-model="editForm.checkOut" />
            </div>
          </div>

          <div class="form-field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Titik Lokasi
            </label>
            <div class="input-wrap">
              <svg class="input-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <input type="text" v-model="editForm.location" placeholder="Contoh: Kantor Pusat Lt. 3" required />
            </div>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-secondary" @click="isEditModalOpen = false">Batal</button>
            <button type="submit" class="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AttendanceLogs, Employees } from '@/stores'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const today = new Date().toISOString().split('T')[0]
const selectedDate = ref(today)
const searchQuery = ref('')
const selectedDepartment = ref<string[]>([])
const isDropdownOpen = ref(false)

const departments = ref([
  { label: 'Engineering', value: 'Engineering' },
  { label: 'Product', value: 'Product' },
  { label: 'Design', value: 'Design' },
  { label: 'Human Resources', value: 'Human Resources' }
])

interface AttendanceLog {
  id: number
  date: string | undefined
  name: string
  checkIn: string
  checkOut: string | null
  location: string
  status: string
}

const isEditModalOpen = ref(false)
const editingLogId = ref<number | null>(null)

const getLabel = () => {
  if (selectedDepartment.value.length === 0) return 'Semua Divisi'
  const first = selectedDepartment.value[0]
  return selectedDepartment.value.length > 1
    ? `${first} (+${selectedDepartment.value.length - 1})`
    : first
}

const clearSelection = () => {
  selectedDepartment.value = []
}

const editForm = ref({
  date: '',
  checkIn: '',
  checkOut: '',
  location: ''
})

const determineStatus = (checkInTime: string) => {
  if (!checkInTime || checkInTime === 'Cuti') return 'Cuti'
  const [hours, minutes] = checkInTime.split(':').map(Number) as [number, number]
  const totalMinutes = hours * 60 + minutes
  return totalMinutes > 8 * 60 ? 'Terlambat' : 'Tepat Waktu'
}

const filteredLogs = computed(() => {
  return AttendanceLogs.value
    .filter(log => log.date === selectedDate.value)
    .map(log => {
      const emp = Employees.value.find(e => e.name === log.name)
      return {
        ...log,
        department: emp ? emp.department : 'Umum',
        status: log.status === 'Cuti' ? 'Cuti' : determineStatus(log.checkIn)
      }
    })
    .filter(log => {
      const matchName = log.name.toLowerCase().includes(searchQuery.value.toLowerCase())
      const matchDept = selectedDepartment.value.length === 0 || selectedDepartment.value.includes(log.department)
      return matchName && matchDept
    })
})

const openEditModal = (log: AttendanceLog) => {
  editingLogId.value = log.id
  editForm.value = {
    date: log.date || '',
    checkIn: log.checkIn,
    checkOut: log.checkOut || '',
    location: log.location
  }
  isEditModalOpen.value = true
}

const saveEditedLog = () => {
  if (editingLogId.value !== null) {
    const log = AttendanceLogs.value.find(l => l.id === editingLogId.value)
    if (log) {
      log.date = editForm.value.date
      log.checkIn = editForm.value.checkIn
      log.checkOut = editForm.value.checkOut || null
      log.location = editForm.value.location
    }
  }
  isEditModalOpen.value = false
  editingLogId.value = null
}

const handleGlobalClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement
  if (!target.closest('.dropdown-wrapper')) {
    isDropdownOpen.value = false
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isDropdownOpen.value = false
    isEditModalOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleGlobalClick)
  document.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleGlobalClick)
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.attendance-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.filter-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.card-title-area h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.card-title-area p {
  font-size: 12px;
  color: var(--text-muted);
}

.filter-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-wrap {
  min-width: 200px;
}

.icon-search {
  position: absolute;
  left: 10px;
  color: var(--text-muted);
  pointer-events: none;
}

.input-control {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease;
}

.input-control:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
}

.input-with-icon {
  padding-left: 30px;
  width: 100%;
}

.date-input {
  cursor: pointer;
}

.dropdown-wrapper {
  position: relative;
}

.select-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  min-width: 160px;
  text-align: left;
}

.select-text {
  font-size: 13px;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.toggle-icons {
  display: flex;
  align-items: center;
  gap: 6px;
}

.btn-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: var(--border-color);
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1;
}

.btn-clear:hover {
  background-color: #ef4444;
  color: #ffffff;
}

.caret-icon {
  color: var(--text-muted);
  transition: transform 0.15s ease;
}

.caret-icon.is-open {
  transform: rotate(180deg);
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 200px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 6px;
  z-index: 100;
  display: flex;
  flex-direction: column;
}

.dropdown-check-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-main);
  cursor: pointer;
}

.dropdown-check-item:hover {
  background-color: var(--bg-subtle);
}

.dropdown-check-item input[type="checkbox"] {
  accent-color: var(--primary);
}

.timeline-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-left: 12px;
  padding-left: 24px;
}

.timeline-list::before {
  content: '';
  position: absolute;
  top: 16px;
  bottom: 16px;
  left: 5px;
  width: 2px;
  background-color: var(--border-color);
}

.timeline-row {
  position: relative;
}

.timeline-indicator {
  position: absolute;
  left: -29px;
  top: 18px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--bg-main);
}

.dot-on-time { background-color: var(--badge-green-text); }
.dot-late { background-color: var(--badge-red-text); }

.log-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 16px;
}

.log-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.log-user-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-fullname {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
}

.user-dept {
  font-size: 11px;
  color: var(--text-muted);
  background-color: var(--bg-subtle);
  padding: 2px 6px;
  border-radius: 4px;
}

.badge-status {
  padding: 3px 10px;
  border-radius: var(--radius-btn);
  font-size: 11px;
  font-weight: 600;
}

.status-active {
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
}

.status-inactive {
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
}

.log-details-strip {
  display: flex;
  align-items: center;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  padding: 10px 14px;
  gap: 16px;
  flex-wrap: wrap;
}

.info-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-name {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.stat-digit {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
}

.stat-location {
  font-weight: 500;
}

.text-green { color: var(--badge-green-text); }

.strip-divider {
  width: 1px;
  height: 24px;
  background-color: var(--border-color);
}

.strip-action {
  margin-left: auto;
}

.btn-edit {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  border-radius: var(--radius-btn);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
}

.btn-edit:hover {
  background-color: var(--bg-subtle);
  border-color: var(--primary);
  color: var(--primary);
}

.empty-timeline {
  text-align: center;
  padding: 40px 20px;
  background-color: var(--bg-card);
  border: 1px dashed var(--border-color);
  border-radius: var(--radius-card);
  color: var(--text-muted);
  font-size: 13px;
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

.modal-dialog {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  animation: modalSlideIn 0.2s ease-out;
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
}

.modal-title-group {
  display: flex;
  flex-direction: column;
}

.modal-head h4 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-head h4 svg {
  color: var(--primary);
  flex-shrink: 0;
}

.modal-subtitle {
  font-size: 12px;
  color: var(--text-muted);
  margin: 2px 0 0;
  font-weight: 400;
}

.btn-close-modal {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 50%;
  color: var(--text-muted);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;
}

.btn-close-modal:hover {
  background-color: var(--bg-subtle);
}

.modal-form {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-section-label::before,
.form-section-label::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: var(--border-color);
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

.form-field label svg {
  flex-shrink: 0;
}

.form-field input {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.form-field input:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrap .input-icon {
  position: absolute;
  left: 11px;
  color: var(--text-muted);
  pointer-events: none;
}

.input-wrap input {
  padding-left: 36px;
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
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
  transform: scale(1.02);
}

@media (max-width: 640px) {
  .strip-divider {
    display: none;
  }
  .strip-action {
    margin-left: 0;
    width: 100%;
  }
}
</style>
