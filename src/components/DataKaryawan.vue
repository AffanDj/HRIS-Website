<template>
  <div class="employee-view">
    <div class="summary-cards">
      <div class="stat-card">
        <span class="stat-title">Total Karyawan</span>
        <div class="stat-val">{{ totalEmployees }}</div>
        <span class="stat-caption">Terdaftar di sistem</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Karyawan Aktif</span>
        <div class="stat-val text-green">{{ activeEmployees }}</div>
        <span class="stat-caption">Status kerja aktif</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Sedang Cuti</span>
        <div class="stat-val text-yellow">{{ onLeaveEmployees }}</div>
        <span class="stat-caption">Izin dan cuti aktif</span>
      </div>
    </div>

    <div class="table-container">
      <div class="table-toolbar">
        <div class="toolbar-title">
          <h3>Daftar Karyawan</h3>
          <p>Menampilkan total {{ filteredEmployees.length }} data karyawan</p>
        </div>
        <div class="toolbar-actions">
          <div class="search-box">
            <svg class="search-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Cari nama, posisi, atau divisi..." 
              class="input-search"
            />
          </div>
          <button class="btn-primary" @click="openAddModal">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Tambah Karyawan</span>
          </button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Karyawan</th>
              <th>Posisi</th>
              <th>Departemen</th>
              <th class="text-center">Status</th>
              <th class="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in paginatedEmployees" :key="emp.id">
              <td class="emp-cell" @click="$router.push(`/karyawan/${emp.id}`)">
                <div class="emp-name">{{ emp.name }}</div>
                <div class="emp-email">{{ emp.email }}</div>
              </td>
              <td>{{ emp.position }}</td>
              <td>
                <span class="dept-tag">{{ emp.department }}</span>
              </td>
              <td class="text-center">
                <span :class="['badge-status', getStatusClass(emp.status)]">
                  {{ emp.status }}
                </span>
              </td>
              <td class="text-center">
                <div class="action-dropdown-wrap">
                  <button 
                    type="button" 
                    class="btn-icon" 
                    @click.stop="toggleMenu($event, emp)"
                    aria-label="Pilihan aksi karyawan"
                    :aria-expanded="openMenuId === emp.id"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <circle cx="12" cy="5" r="2"></circle>
                      <circle cx="12" cy="12" r="2"></circle>
                      <circle cx="12" cy="19" r="2"></circle>
                    </svg>
                  </button>
                  <Teleport to="body">
                    <div 
                      v-if="openMenuId === emp.id" 
                      class="menu-popover" 
                      :style="menuPosition"
                      @click.stop
                    >
                      <button type="button" class="menu-item" @click="handleMenuAction('view', emp)">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                        <span>Lihat Profil</span>
                      </button>
                      <button type="button" class="menu-item" @click="handleMenuAction('edit', emp)">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                        <span>Edit Data</span>
                      </button>
                      <div class="menu-divider"></div>
                      <button type="button" class="menu-item text-danger" @click="handleMenuAction('delete', emp)">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        <span>Hapus</span>
                      </button>
                    </div>
                  </Teleport>
                </div>
              </td>
            </tr>
            <tr v-if="filteredEmployees.length === 0">
              <td colspan="5" class="empty-table-cell">
                Tidak ada data karyawan yang cocok dengan pencarian Anda.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination-bar">
        <div class="pagination-label">
          Menampilkan {{ (currentPage - 1) * itemsPerPage + 1 }} sampai 
          {{ Math.min(currentPage * itemsPerPage, filteredEmployees.length) }} 
          dari {{ filteredEmployees.length }} data
        </div>
        <div class="pagination-ctrls">
          <button class="btn-page" :disabled="currentPage === 1" @click="prevPage" aria-label="Halaman sebelumnya">
            &larr; Prev
          </button>
          <span class="page-current">{{ currentPage }} / {{ totalPages || 1 }}</span>
          <button class="btn-page" :disabled="currentPage === totalPages || totalPages === 0" @click="nextPage" aria-label="Halaman berikutnya">
            Next &rarr;
          </button>
        </div>
      </div>
    </div>

    <div v-if="isModalOpen" class="modal-backdrop modal-enter" @click.self="isModalOpen = false">
      <div class="modal-dialog">
        <div class="modal-accent-bar"></div>
        
        <div class="modal-head">
          <div class="modal-head-text">
            <h4 class="modal-title">
              <span class="modal-title-icon" :class="isEditMode ? 'icon-mode-edit' : 'icon-mode-add'">
                <svg v-if="isEditMode" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <line x1="20" y1="8" x2="20" y2="14"/>
                  <line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
              </span>
              {{ isEditMode ? 'Edit Data Karyawan' : 'Tambah Karyawan Baru' }}
            </h4>
            <p class="modal-subtitle">
              {{ isEditMode ? 'Perbarui informasi dan kredensial karyawan' : 'Daftarkan anggota tim baru ke dalam portal perusahaan' }}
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
          <div v-if="isEditMode" class="spotlight-content">
            <div class="spotlight-avatar">{{ getInitials(newEmp.name) }}</div>
            <div class="spotlight-meta">
              <div class="spotlight-name">{{ newEmp.name || 'Nama Karyawan' }}</div>
              <div class="spotlight-desc">{{ newEmp.position || 'Posisi' }} &bull; {{ newEmp.department || 'Departemen' }}</div>
            </div>
            <span class="spotlight-badge" :class="getStatusClass(newEmp.status || 'Aktif')">
              {{ newEmp.status || 'Aktif' }}
            </span>
          </div>
          <div v-else class="spotlight-content">
            <div class="spotlight-avatar avatar-add">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div class="spotlight-meta">
              <div class="spotlight-name">Pendaftaran Akun Baru</div>
              <div class="spotlight-desc">Karyawan akan otomatis terdaftar dengan status kerja aktif</div>
            </div>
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

          <div v-if="isEditMode" class="form-field">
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
              <svg v-if="isEditMode" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              <span>{{ isEditMode ? 'Simpan Perubahan' : 'Tambahkan Karyawan' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="isConfirmDeleteOpen" class="modal-backdrop modal-enter" @click.self="isConfirmDeleteOpen = false">
      <div class="modal-dialog modal-sm">
        <div class="modal-accent-bar accent-danger"></div>
        <div class="modal-head">
          <div class="modal-head-text">
            <h4 class="modal-title text-danger-title">
              <span class="modal-title-icon icon-mode-danger">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </span>
              Konfirmasi Hapus Data
            </h4>
            <p class="modal-subtitle">Tindakan ini permanen dan tidak dapat dibatalkan</p>
          </div>
          <button class="btn-close-modal" @click="isConfirmDeleteOpen = false" aria-label="Tutup">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="modal-form">
          <div class="delete-employee-card" v-if="selectedEmployee">
            <div class="delete-emp-avatar">{{ getInitials(selectedEmployee.name) }}</div>
            <div class="delete-emp-info">
              <span class="delete-emp-name">{{ selectedEmployee.name }}</span>
              <span class="delete-emp-role">{{ selectedEmployee.position }} &bull; {{ selectedEmployee.department }}</span>
            </div>
            <span class="badge-status" :class="getStatusClass(selectedEmployee.status)">
              {{ selectedEmployee.status }}
            </span>
          </div>

          <div class="delete-warning-callout">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="warning-callout-icon">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p>Menghapus karyawan ini akan menghapus akses akun, rekap absensi, dan data permohonan cuti terkait secara permanen.</p>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-secondary" @click="isConfirmDeleteOpen = false">Batal</button>
            <button type="button" class="btn-danger" @click="selectedEmployee && deleteEmployee(selectedEmployee.id)">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
              <span>Ya, Hapus Karyawan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Employees } from '@/stores'
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

export interface Employee {
  id: number
  name: string
  email: string
  position: string
  department: string
  status: string
}

const selectedEmployee = ref<Employee | null>(null)
const searchQuery = ref('')
const isModalOpen = ref(false)
const isEditMode = ref(false)
const editingId = ref<number | null>(null)
const openMenuId = ref<number | null>(null)
const isConfirmDeleteOpen = ref(false)
const menuPosition = ref({ top: '0px', left: '0px' })

const toggleMenu = (event: MouseEvent, emp: Employee) => {
  if (openMenuId.value === emp.id) {
    openMenuId.value = null
    return
  }

  openMenuId.value = emp.id
  const button = event.currentTarget as HTMLElement
  const rect = button.getBoundingClientRect()
  menuPosition.value = {
    top: `${rect.bottom + 4}px`,
    left: `${rect.right - 160}px`
  }
}

const handleMenuAction = (action: string, emp: Employee) => {
  openMenuId.value = null

  if (action === 'edit') {
    openEditModal(emp)
  } else if (action === 'delete') {
    selectedEmployee.value = emp
    isConfirmDeleteOpen.value = true
  } else if (action === 'view') {
    router.push(`/karyawan/${emp.id}`)
  }
}

const closeMenu = () => {
  openMenuId.value = null
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    closeMenu()
    isModalOpen.value = false
    isConfirmDeleteOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', closeMenu)
  window.addEventListener('scroll', closeMenu, true)
  document.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', closeMenu)
  window.removeEventListener('scroll', closeMenu, true)
  document.removeEventListener('keydown', handleKeyDown)
})

const newEmp = ref<Partial<Employee>>({
  name: '',
  email: '',
  position: '',
  department: 'Engineering',
  status: 'Aktif'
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

const totalEmployees = computed(() => Employees.value.filter(emp => emp.status !== 'Resign').length)
const activeEmployees = computed(() => Employees.value.filter(emp => emp.status === 'Aktif').length)
const onLeaveEmployees = computed(() => Employees.value.filter(emp => emp.status === 'Cuti').length)

const filteredEmployees = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return Employees.value

  return Employees.value.filter(emp =>
    emp.name.toLowerCase().includes(keyword) ||
    emp.position.toLowerCase().includes(keyword) ||
    emp.department.toLowerCase().includes(keyword)
  )
})

const currentPage = ref(1)
const itemsPerPage = ref(8)

watch(searchQuery, () => {
  currentPage.value = 1
})

const totalPages = computed(() => Math.ceil(filteredEmployees.value.length / itemsPerPage.value))

const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredEmployees.value.slice(start, start + itemsPerPage.value)
})

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}

const openAddModal = () => {
  isEditMode.value = false
  editingId.value = null
  newEmp.value = { name: '', email: '', position: '', department: 'Engineering', status: 'Aktif' }
  isModalOpen.value = true
}

const openEditModal = (emp: Employee) => {
  isEditMode.value = true
  editingId.value = emp.id
  newEmp.value = { ...emp }
  isModalOpen.value = true
}

const handleSubmit = () => {
  if (isEditMode.value) {
    const target = Employees.value.find(e => e.id === editingId.value)
    if (target) {
      target.name = newEmp.value.name || ''
      target.email = newEmp.value.email || ''
      target.position = newEmp.value.position || ''
      target.department = newEmp.value.department || ''
      if (newEmp.value.status) {
        target.status = newEmp.value.status
      }
    }
  } else {
    Employees.value.unshift({
      id: Date.now(),
      name: newEmp.value.name || '',
      email: newEmp.value.email || '',
      position: newEmp.value.position || '',
      department: newEmp.value.department || 'Engineering',
      status: newEmp.value.status || 'Aktif'
    })
  }
  isModalOpen.value = false
}

const deleteEmployee = (id: number) => {
  Employees.value = Employees.value.filter(emp => emp.id !== id)
  const maxPage = Math.ceil(filteredEmployees.value.length / itemsPerPage.value)
  if (currentPage.value > maxPage && maxPage > 0) {
    currentPage.value = maxPage
  }
  isConfirmDeleteOpen.value = false
}

const getStatusClass = (status: string) => {
  const s = status.toLowerCase()
  if (s === 'aktif') return 'status-active'
  if (s === 'cuti') return 'status-leave'
  return 'status-inactive'
}
</script>

<style scoped>
.employee-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.stat-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
}

.stat-title {
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 500;
  margin-bottom: 6px;
}

.stat-val {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-main);
  line-height: 1.1;
  margin-bottom: 4px;
  letter-spacing: -0.02em;
}

.text-green { color: var(--badge-green-text); }
.text-yellow { color: var(--badge-yellow-text); }

.stat-caption {
  font-size: 11px;
  color: var(--text-muted);
}

.table-container {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  overflow: hidden;
}

.table-toolbar {
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  flex-wrap: wrap;
  gap: 12px;
}

.toolbar-title h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.toolbar-title p {
  font-size: 12px;
  color: var(--text-muted);
}

.toolbar-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: var(--text-muted);
  pointer-events: none;
}

.input-search {
  padding: 8px 12px 8px 32px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
  background-color: var(--bg-subtle);
  font-size: 13px;
  color: var(--text-main);
  width: 240px;
  outline: none;
  transition: border-color 0.15s ease;
}

.input-search:focus {
  border-color: var(--primary);
  background-color: var(--bg-card);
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

.table-responsive {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

.data-table th {
  background-color: var(--bg-subtle);
  padding: 12px 18px;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 12px;
  border-bottom: 1px solid var(--border-color);
  white-space: nowrap;
}

.data-table td {
  padding: 12px 18px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-main);
}

.emp-cell {
  cursor: pointer;
}

.emp-cell:hover .emp-name {
  color: var(--primary);
}

.emp-name {
  font-weight: 600;
  color: var(--text-main);
  font-size: 13px;
}

.emp-email {
  font-size: 11px;
  color: var(--text-muted);
}

.dept-tag {
  display: inline-block;
  font-size: 11px;
  color: var(--text-muted);
  background-color: var(--bg-subtle);
  padding: 2px 8px;
  border-radius: 4px;
}

.text-center {
  text-align: center;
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

.action-dropdown-wrap {
  position: relative;
  display: inline-block;
}

.btn-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  background-color: transparent;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.btn-icon:hover {
  background-color: var(--bg-subtle);
  color: var(--text-main);
}

.menu-popover {
  position: fixed;
  width: 160px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 4px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: none;
  background: transparent;
  border-radius: 6px;
  color: var(--text-main);
  font-size: 12px;
  font-weight: 500;
  text-align: left;
}

.menu-item:hover {
  background-color: var(--bg-subtle);
}

.menu-item.text-danger {
  color: #dc2626;
}

.menu-item.text-danger:hover {
  background-color: var(--badge-red-bg);
}

.menu-divider {
  height: 1px;
  background-color: var(--border-color);
  margin: 4px 0;
}

.empty-table-cell {
  text-align: center;
  padding: 36px;
  color: var(--text-muted);
  font-style: italic;
}

.pagination-bar {
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-card);
  font-size: 12px;
}

.pagination-label {
  color: var(--text-muted);
}

.pagination-ctrls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-page {
  padding: 6px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-btn);
  background-color: transparent;
  color: var(--text-main);
  font-size: 12px;
  font-weight: 500;
  transition: all 0.15s ease;
}

.btn-page:hover:not(:disabled) {
  border-color: var(--primary);
  color: var(--primary);
}

.btn-page:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-current {
  font-weight: 600;
  color: var(--text-main);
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

.modal-dialog.modal-sm {
  max-width: 440px;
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

.modal-title.text-danger-title {
  color: #dc2626;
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

.icon-mode-add {
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
}

.icon-mode-danger {
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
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

.spotlight-avatar.avatar-add {
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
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

.delete-employee-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
}

.delete-emp-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--badge-red-bg);
  color: var(--badge-red-text);
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.delete-emp-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.delete-emp-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.delete-emp-role {
  font-size: 11px;
  color: var(--text-muted);
}

.delete-warning-callout {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  background-color: var(--badge-red-bg);
  border: 1px solid rgba(220, 38, 38, 0.2);
  border-radius: var(--radius-input);
  color: var(--badge-red-text);
  font-size: 12px;
  line-height: 1.4;
}

.warning-callout-icon {
  flex-shrink: 0;
  margin-top: 1px;
  color: var(--badge-red-text);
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

.btn-danger {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: var(--radius-btn);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-danger:hover {
  background-color: #b91c1c;
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .summary-cards {
    grid-template-columns: 1fr;
  }
  .input-search {
    width: 100%;
  }
  .toolbar-actions {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
