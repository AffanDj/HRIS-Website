<template>
  <div class="leave-board">
    <div class="board-header">
      <div class="header-text">
        <h3>Papan Pengajuan Cuti</h3>
        <p>Kelola dan tinjau status permohonan izin karyawan secara interaktif.</p>
      </div>
      <button class="btn-primary" @click="openAddModal">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span>Buat Pengajuan</span>
      </button>
    </div>

    <div class="kanban-grid">
      <div class="kanban-col" @dragover.prevent @drop="onDrop('Menunggu')">
        <div class="col-head">
          <div class="col-title-wrap">
            <span class="col-indicator dot-yellow"></span>
            <h4>Menunggu Konfirmasi</h4>
          </div>
          <span class="badge-count">{{ pendingLeaves.length }}</span>
        </div>

        <div class="cards-stack">
          <div 
            v-for="req in pendingLeaves" 
            :key="req.id" 
            class="kanban-card"
            :class="{ 'dragging': draggedItemId === req.id }" 
            draggable="true"
            @dragstart="onDragStart($event, req.id)"
          >
            <div class="card-meta-row">
              <span :class="['type-tag', req.type === 'Sakit' ? 'tag-yellow' : 'tag-blue']">
                {{ req.type }}
              </span>
              <span class="card-id">#{{ String(req.id).slice(-4) }}</span>
            </div>
            <h5 class="applicant-name">{{ req.name }}</h5>
            <p class="applicant-role">{{ req.position }} &bull; {{ req.department }}</p>
            
            <div class="date-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
              </svg>
              <span>{{ req.dateRange }}</span>
            </div>

            <div class="card-ctrls">
              <button class="btn-approve" @click="updateStatus(req.id, 'Disetujui')">
                Setujui
              </button>
              <button class="btn-reject" @click="updateStatus(req.id, 'Ditolak')">
                Tolak
              </button>
            </div>
          </div>

          <div v-if="pendingLeaves.length === 0" class="empty-col-notice">
            Tidak ada permohonan yang menunggu.
          </div>
        </div>
      </div>

      <div class="kanban-col" @dragover.prevent @drop="onDrop('Disetujui')">
        <div class="col-head">
          <div class="col-title-wrap">
            <span class="col-indicator dot-green"></span>
            <h4>Telah Disetujui</h4>
          </div>
          <span class="badge-count">{{ approvedLeaves.length }}</span>
        </div>

        <div class="cards-stack">
          <div 
            v-for="req in approvedLeaves" 
            :key="req.id" 
            class="kanban-card"
            :class="{ 'dragging': draggedItemId === req.id }" 
            draggable="true"
            @dragstart="onDragStart($event, req.id)"
          >
            <div class="card-meta-row">
              <span :class="['type-tag', req.type === 'Sakit' ? 'tag-yellow' : 'tag-blue']">
                {{ req.type }}
              </span>
              <span class="approved-badge">Disetujui</span>
            </div>
            <h5 class="applicant-name">{{ req.name }}</h5>
            <p class="applicant-role">{{ req.position }} &bull; {{ req.department }}</p>
            
            <div class="date-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
              </svg>
              <span>{{ req.dateRange }}</span>
            </div>

            <div class="card-ctrls">
              <button class="btn-undo" @click="updateStatus(req.id, 'Menunggu')">
                Kembalikan Status
              </button>
            </div>
          </div>

          <div v-if="approvedLeaves.length === 0" class="empty-col-notice">
            Belum ada permohonan yang disetujui.
          </div>
        </div>
      </div>

      <div class="kanban-col" @dragover.prevent @drop="onDrop('Ditolak')">
        <div class="col-head">
          <div class="col-title-wrap">
            <span class="col-indicator dot-red"></span>
            <h4>Ditolak</h4>
          </div>
          <span class="badge-count">{{ rejectedLeaves.length }}</span>
        </div>

        <div class="cards-stack">
          <div 
            v-for="req in rejectedLeaves" 
            :key="req.id" 
            class="kanban-card"
            :class="{ 'dragging': draggedItemId === req.id }" 
            draggable="true"
            @dragstart="onDragStart($event, req.id)"
          >
            <div class="card-meta-row">
              <span class="type-tag tag-red">{{ req.type }}</span>
              <span class="rejected-badge">Ditolak</span>
            </div>
            <h5 class="applicant-name">{{ req.name }}</h5>
            <p class="applicant-role">{{ req.position }} &bull; {{ req.department }}</p>
            
            <div class="date-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
              </svg>
              <span>{{ req.dateRange }}</span>
            </div>

            <div v-if="req.rejectReason" class="reason-box">
              <strong>Alasan:</strong> {{ req.rejectReason }}
            </div>

            <div class="card-ctrls">
              <button class="btn-undo" @click="updateStatus(req.id, 'Menunggu')">
                Tinjau Ulang
              </button>
            </div>
          </div>

          <div v-if="rejectedLeaves.length === 0" class="empty-col-notice">
            Tidak ada permohonan yang ditolak.
          </div>
        </div>
      </div>
    </div>

    <div v-if="isModalOpen" class="modal-backdrop" @click.self="isModalOpen = false">
      <div class="modal-dialog">
        <div class="modal-accent-bar"></div>
        <div class="modal-head">
          <div>
            <h4>Buat Permohonan Cuti Baru</h4>
            <p class="modal-subtitle">Lengkapi data pengajuan cuti karyawan</p>
          </div>
          <button class="btn-close-modal" @click="isModalOpen = false" aria-label="Tutup">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>

        <form @submit.prevent="submitRequest" class="modal-form">
          <div class="form-field autocomplete-wrap">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="8" r="4" /><path d="M6 21v-1a6 6 0 0 1 6-6h0" /><circle cx="18" cy="18" r="3" /><path d="m21 21-1.5-1.5" /></svg>
              Pilih Karyawan
            </label>
            <div class="input-wrap">
              <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <input 
                type="text" 
                v-model="searchQueryEmp" 
                @focus="showEmpDropdown = true" 
                placeholder="Ketik nama karyawan..." 
                required 
              />
            </div>
            <div v-if="showEmpDropdown" class="autocomplete-menu">
              <div 
                v-for="emp in filteredEmployeesList" 
                :key="emp.id" 
                class="autocomplete-entry"
                @mousedown.prevent="selectEmployee(emp)"
              >
                <div class="entry-name">{{ emp.name }}</div>
                <div class="entry-sub">{{ emp.position }} &bull; {{ emp.department }}</div>
              </div>
              <div v-if="filteredEmployeesList.length === 0" class="autocomplete-none">
                Karyawan tidak ditemukan.
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a4 4 0 0 0-8 0v2" /></svg>
                Posisi
              </label>
              <input type="text" v-model="newReq.position" placeholder="Terisi otomatis..." readonly class="input-readonly" />
            </div>
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
                Departemen
              </label>
              <input type="text" v-model="newReq.department" placeholder="Terisi otomatis..." readonly class="input-readonly" />
            </div>
          </div>

          <div class="form-field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" /></svg>
              Jenis Cuti
            </label>
            <select v-model="newReq.type" required>
              <option value="Tahunan">Cuti Tahunan</option>
              <option value="Sakit">Sakit (dengan Surat Keterangan)</option>
              <option value="Alasan Penting">Alasan Penting / Darurat</option>
            </select>
          </div>

          <div class="form-section-label">Periode Cuti</div>

          <div class="form-row">
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                Tanggal Mulai
              </label>
              <input type="date" v-model="startDate" required />
            </div>
            <div class="form-field">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                Tanggal Selesai
              </label>
              <input type="date" v-model="endDate" required />
            </div>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-secondary" @click="isModalOpen = false">Batal</button>
            <button type="submit" class="btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
              Kirimkan Permohonan
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="isRejectModalOpen" class="modal-backdrop" @click.self="isRejectModalOpen = false">
      <div class="modal-dialog modal-sm">
        <div class="modal-accent-bar accent-danger"></div>
        <div class="modal-head">
          <h4>Tolak Permohonan Cuti</h4>
          <button class="btn-close-modal" @click="isRejectModalOpen = false" aria-label="Tutup">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>

        <form @submit.prevent="submitReject" class="modal-form">
          <div class="warning-icon-wrap">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
          </div>
          <p class="reject-warning">
            Silakan tuliskan catatan atau alasan penolakan agar karyawan bersangkutan memahami keputusannya.
          </p>

          <div class="form-field">
            <label>Alasan Penolakan</label>
            <textarea 
              v-model="rejectReasonText" 
              placeholder="Contoh: Bertepatan dengan rilis proyek utama divisi..." 
              rows="3" 
              required
            ></textarea>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-secondary" @click="isRejectModalOpen = false">Batal</button>
            <button type="submit" class="btn-danger">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
              Konfirmasi Penolakan
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { leaveRequests, Employees, AttendanceLogs } from '@/stores'
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

interface LeaveRequest {
  id: number
  name: string
  position: string
  department: string
  type: string
  dateRange: string
  status: 'Menunggu' | 'Disetujui' | 'Ditolak'
  rejectReason?: string
}

const isModalOpen = ref(false)
const startDate = ref('')
const endDate = ref('')
const isRejectModalOpen = ref(false)
const rejectReasonText = ref('')
const pendingRejectId = ref<number | null>(null)
const draggedItemId = ref<number | null>(null)
const searchQueryEmp = ref('')
const showEmpDropdown = ref(false)

const onDragStart = (evt: DragEvent, id: number) => {
  draggedItemId.value = id
  if (evt.dataTransfer) {
    evt.dataTransfer.effectAllowed = 'move'
    evt.dataTransfer.dropEffect = 'move'
  }
}

const onDrop = (newStatus: 'Menunggu' | 'Disetujui' | 'Ditolak') => {
  if (draggedItemId.value !== null) {
    updateStatus(draggedItemId.value, newStatus)
    draggedItemId.value = null
  }
}

const syncAttendance = (name: string, dateRange: string) => {
  let startString = ''
  let endString = ''

  if (dateRange.includes(' - ')) {
    const dates = dateRange.split(' - ')
    startString = (dates[0] || '').trim()
    endString = (dates[1] || '').trim()
  } else {
    startString = dateRange.trim()
    endString = dateRange.trim()
  }

  const startMillis = new Date(startString).setHours(0, 0, 0, 0)
  const endMillis = new Date(endString).setHours(23, 59, 59, 999)

  if (isNaN(startMillis) || isNaN(endMillis)) return
  AttendanceLogs.value.forEach(log => {
    if (log.name === name && log.date) {
      const logDateMillis = new Date(log.date).getTime()
      if (logDateMillis >= startMillis && logDateMillis <= endMillis) {
        log.status = 'Cuti'
        log.checkIn = 'Cuti'
        log.checkOut = 'Cuti'
      }
    }
  })
}

const filteredEmployeesList = computed(() => {
  const q = searchQueryEmp.value.trim().toLowerCase()
  if (!q) return Employees.value
  return Employees.value.filter(emp => emp.name.toLowerCase().includes(q))
})

const selectEmployee = (emp: any) => {
  newReq.value.name = emp.name
  newReq.value.position = emp.position
  newReq.value.department = emp.department
  searchQueryEmp.value = emp.name
  showEmpDropdown.value = false
}

const newReq = ref<Partial<LeaveRequest>>({
  name: '',
  position: '',
  department: 'Engineering',
  type: 'Tahunan'
})

const openAddModal = () => {
  newReq.value = { name: '', position: '', department: '', type: 'Tahunan' }
  searchQueryEmp.value = ''
  startDate.value = ''
  endDate.value = ''
  isModalOpen.value = true
}

const formatDate = (value: string) => {
  if (!value) return ''
  const date = new Date(value)
  const day = new Intl.DateTimeFormat('id-ID', { day: 'numeric' }).format(date)
  const month = new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(date)
  const year = new Intl.DateTimeFormat('id-ID', { year: 'numeric' }).format(date)
  return `${day} ${month} ${year}`
}

const submitRequest = () => {
  const formattedStartDate = formatDate(startDate.value)
  const formattedEndDate = formatDate(endDate.value)

  const dateRange = startDate.value === endDate.value
    ? formattedStartDate
    : `${formattedStartDate} - ${formattedEndDate}`

  leaveRequests.value.unshift({
    id: Date.now(),
    name: newReq.value.name || '',
    position: newReq.value.position || '',
    department: newReq.value.department || 'Engineering',
    type: newReq.value.type || 'Tahunan',
    dateRange: dateRange,
    status: 'Menunggu'
  })
  isModalOpen.value = false
}

const pendingLeaves = computed(() => leaveRequests.value.filter(req => req.status === 'Menunggu'))
const approvedLeaves = computed(() => leaveRequests.value.filter(req => req.status === 'Disetujui'))
const rejectedLeaves = computed(() => leaveRequests.value.filter(req => req.status === 'Ditolak'))

const updateStatus = (id: number, newStatus: 'Menunggu' | 'Disetujui' | 'Ditolak') => {
  if (newStatus === 'Ditolak') {
    pendingRejectId.value = id
    rejectReasonText.value = ''
    isRejectModalOpen.value = true
    return
  }

  const req = leaveRequests.value.find(r => r.id === id)
  if (req) {
    req.rejectReason = undefined
    req.status = newStatus
    if (newStatus === 'Disetujui') {
      syncAttendance(req.name, req.dateRange)
    }
  }
}

const submitReject = () => {
  if (pendingRejectId.value !== null) {
    const req = leaveRequests.value.find(r => r.id === pendingRejectId.value)
    if (req) {
      req.rejectReason = rejectReasonText.value || 'Tidak ada alasan spesifik'
      req.status = 'Ditolak'
    }
  }
  isRejectModalOpen.value = false
  pendingRejectId.value = null
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isModalOpen.value = false
    isRejectModalOpen.value = false
    showEmpDropdown.value = false
  }
}

watch(pendingLeaves, (newValues) => {
  console.log("data menunggu:", newValues);
}, {deep: true})

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.leave-board {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.board-header {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.header-text h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.header-text p {
  font-size: 12px;
  color: var(--text-muted);
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-btn);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background-color 0.15s ease;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.kanban-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  align-items: start;
}

.kanban-col {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 480px;
}

.col-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.col-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.col-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot-yellow { background-color: var(--badge-yellow-text); }
.dot-green { background-color: var(--badge-green-text); }
.dot-red { background-color: var(--badge-red-text); }

.col-head h4 {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
}

.badge-count {
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  padding: 2px 8px;
  border-radius: var(--radius-btn);
  font-size: 11px;
  font-weight: 600;
}

.cards-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kanban-card {
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: grab;
  transition: border-color 0.15s ease;
}

.kanban-card:active {
  cursor: grabbing;
}

.kanban-card.dragging {
  opacity: 0.5;
  border-style: dashed;
}

.card-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.type-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
}

.tag-yellow { background-color: var(--badge-yellow-bg); color: var(--badge-yellow-text); }
.tag-blue { background-color: var(--badge-blue-bg); color: var(--badge-blue-text); }
.tag-red { background-color: var(--badge-red-bg); color: var(--badge-red-text); }

.card-id {
  font-family: monospace;
  font-size: 10px;
  color: var(--text-muted);
}

.approved-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--badge-green-text);
}

.rejected-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--badge-red-text);
}

.applicant-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
}

.applicant-role {
  font-size: 11px;
  color: var(--text-muted);
}

.date-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-muted);
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 4px 8px;
  border-radius: 4px;
  width: fit-content;
}

.reason-box {
  background-color: var(--badge-red-bg);
  border: 1px solid rgba(153, 27, 27, 0.2);
  color: var(--badge-red-text);
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 11px;
  line-height: 1.3;
}

.card-ctrls {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.btn-approve {
  flex: 1;
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
  border: none;
  border-radius: var(--radius-btn);
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 600;
  transition: opacity 0.15s ease;
}

.btn-approve:hover {
  opacity: 0.85;
}

.btn-reject {
  flex: 1;
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
  border: none;
  border-radius: var(--radius-btn);
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 600;
  transition: opacity 0.15s ease;
}

.btn-reject:hover {
  opacity: 0.85;
}

.btn-undo {
  width: 100%;
  background-color: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  border-radius: var(--radius-btn);
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 500;
}

.btn-undo:hover {
  background-color: var(--bg-card);
  color: var(--text-main);
}

.empty-col-notice {
  text-align: center;
  padding: 24px 12px;
  color: var(--text-muted);
  font-size: 12px;
  font-style: italic;
  border: 1px dashed var(--border-color);
  border-radius: var(--radius-input);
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
  animation: modalSlideIn 0.2s ease-out;
}

.modal-dialog {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  width: 100%;
  max-width: 460px;
  overflow: hidden;
  animation: modalSlideIn 0.2s ease-out;
}

.modal-dialog.modal-sm {
  max-width: 400px;
}

.modal-accent-bar {
  height: 3px;
  background-color: var(--primary);
  border-radius: var(--radius-card) var(--radius-card) 0 0;
}

.modal-accent-bar.accent-danger {
  background-color: #dc2626;
}

.modal-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.modal-head h4 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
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
  border: none;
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

.form-field input,
.form-field select,
.form-field textarea {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input-readonly {
  opacity: 0.7;
  cursor: not-allowed;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrap .input-icon {
  position: absolute;
  left: 10px;
  color: var(--text-muted);
  pointer-events: none;
  flex-shrink: 0;
}

.input-wrap input {
  padding-left: 36px;
  width: 100%;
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

.autocomplete-wrap {
  position: relative;
}

.autocomplete-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  max-height: 180px;
  overflow-y: auto;
  z-index: 10;
  margin-top: 4px;
}

.autocomplete-entry {
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid var(--border-color);
  border-left: 3px solid transparent;
  transition: background-color 0.1s ease, border-color 0.1s ease;
}

.autocomplete-entry:last-child {
  border-bottom: none;
}

.autocomplete-entry:hover {
  background-color: var(--bg-subtle);
  border-left-color: var(--primary);
  padding-left: 12px;
}

.entry-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
}

.entry-sub {
  font-size: 11px;
  color: var(--text-muted);
}

.autocomplete-none {
  padding: 12px;
  text-align: center;
  color: var(--text-muted);
  font-size: 12px;
}

.warning-icon-wrap {
  display: flex;
  justify-content: center;
}

.warning-icon-wrap svg {
  padding: 10px;
  background-color: rgba(220, 38, 38, 0.08);
  border-radius: 50%;
}

.reject-warning {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.4;
  text-align: center;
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

.btn-danger {
  background-color: #dc2626;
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

.btn-danger:hover {
  background-color: #b91c1c;
  transform: scale(1.02);
}

@media (max-width: 900px) {
  .kanban-grid {
    grid-template-columns: 1fr;
  }
}
</style>