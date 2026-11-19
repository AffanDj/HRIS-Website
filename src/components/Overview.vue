<template>
  <div class="dashboard-analytics">
    <div class="summary-hero">
      <div class="hero-left">
        <h2>Selamat datang kembali, Affan</h2>
        <p class="hero-desc">Berikut ikhtisar data kehadiran dan pengajuan tim hari ini.</p>
      </div>
      <div class="hero-date">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>{{ currentDate }}</span>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Total Karyawan</span>
          <div class="stat-icon-wrap icon-blue">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
            </svg>
          </div>
        </div>
        <div class="stat-value">{{ totalKaryawan }}</div>
        <span class="stat-note">Karyawan aktif terdaftar</span>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Hadir Hari Ini</span>
          <div class="stat-icon-wrap icon-green">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
        <div class="stat-value text-green">{{ totalHadir }}</div>
        <span class="stat-note">Tercatat di sistem absensi</span>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Sedang Cuti</span>
          <div class="stat-icon-wrap icon-yellow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
            </svg>
          </div>
        </div>
        <div class="stat-value text-yellow">{{ totalCuti }}</div>
        <span class="stat-note">Izin dan cuti terverifikasi</span>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Terlambat Hari Ini</span>
          <div class="stat-icon-wrap icon-red">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
        </div>
        <div class="stat-value text-red">{{ totalTerlambat }}</div>
        <span class="stat-note">Clock-in setelah pukul 08:00</span>
      </div>
    </div>

    <div class="dashboard-columns">
      <div class="col-main">
        <div class="widget-card">
          <div class="card-header">
            <div>
              <h3>Tingkat Kehadiran Mingguan</h3>
              <p class="card-subtitle">Persentase ketepatan waktu karyawan selama 7 hari kerja terakhir</p>
            </div>
            <span class="badge-trend">+2.4% vs pekan lalu</span>
          </div>
          
          <div class="chart-box">
            <div class="bar-col" v-for="day in weeklyStats" :key="day.day">
              <div class="bar-track">
                <div class="bar-bar" :style="{ height: day.percent + '%' }">
                  <span class="bar-tip">{{ day.percent }}%</span>
                </div>
              </div>
              <span class="bar-label">{{ day.day }}</span>
            </div>
          </div>
        </div>

        <div class="widget-card">
          <div class="card-header">
            <div>
              <h3>Menunggu Persetujuan Cuti</h3>
              <p class="card-subtitle">Permohonan yang memerlukan konfirmasi HR</p>
            </div>
            <router-link to="/Cuti" class="link-btn" v-if="pendingLeaves.length > 0">
              Lihat di Kanban &rarr;
            </router-link>
          </div>

          <div class="task-list" v-if="pendingLeaves.length > 0">
            <div class="task-item" v-for="req in pendingLeaves.slice(0, 4)" :key="req.id">
              <div class="item-avatar">{{ getInitials(req.name) }}</div>
              <div class="item-content">
                <div class="item-title">{{ req.name }}</div>
                <div class="item-meta">{{ req.type }} &bull; {{ req.dateRange }}</div>
              </div>
              <span class="status-badge pending">Menunggu</span>
            </div>
            <div v-if="pendingLeaves.length > 4" class="more-row">
              +{{ pendingLeaves.length - 4 }} pengajuan lainnya dapat diperiksa di menu Pengajuan Cuti.
            </div>
          </div>
          
          <div class="empty-box" v-else>
            <p>Tidak ada permohonan cuti yang tertunda saat ini.</p>
          </div>
        </div>
      </div>

      <div class="col-side">
        <div class="widget-card">
          <div class="card-header">
            <div>
              <h3>Sedang Cuti Hari Ini</h3>
              <p class="card-subtitle">Karyawan tidak berada di kantor</p>
            </div>
          </div>

          <div class="task-list" v-if="sedangCuti.length > 0">
            <div class="task-item" v-for="req in sedangCuti.slice(0, 4)" :key="req.id">
              <div class="item-avatar">{{ getInitials(req.name) }}</div>
              <div class="item-content">
                <div class="item-title">{{ req.name }}</div>
                <div class="item-meta">{{ req.type }} ({{ req.dateRange }})</div>
              </div>
            </div>
            <div v-if="sedangCuti.length > 4" class="more-row">
              +{{ sedangCuti.length - 4 }} karyawan lainnya sedang cuti.
            </div>
          </div>
          <div class="empty-box" v-else>
            <p>Semua karyawan dijadwalkan masuk kerja hari ini.</p>
          </div>
        </div>

        <div class="widget-card">
          <div class="card-header">
            <div>
              <h3>Catatan Operasional</h3>
              <p class="card-subtitle">Pengumuman internal divisi</p>
            </div>
          </div>
          <div class="announcement-list">
            <div class="note-item">
              <div class="note-dot dot-blue"></div>
              <div class="note-content">
                <strong>Townhall Triwulan Akhir</strong>
                <span>Jumat, 15:00 WIB di Ruang Serbaguna dan daring.</span>
              </div>
            </div>
            <div class="note-item">
              <div class="note-dot dot-yellow"></div>
              <div class="note-content">
                <strong>Sinkronisasi Data Absensi</strong>
                <span>Pembaruan log otomatis dilakukan setiap pergantian shift kerja.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Employees, leaveRequests, AttendanceLogs } from '@/stores'

const today = new Date().toISOString().split('T')[0]

const totalKaryawan = computed(() => Employees.value.filter(emp => emp.status !== 'Resign').length)

const sedangCuti = computed(() =>
  leaveRequests.value.filter(req => {
    if (req.status !== 'Disetujui' || !req.dateRange) return false
    
    const todayMillis = new Date().setHours(0, 0, 0, 0)
    let startString = ''
    let endString = ''
    
    if (req.dateRange.includes(' - ')) {
      const dates = req.dateRange.split(' - ')
      startString = (dates[0] || '').trim() 
      endString = (dates[1] || '').trim()
    } else {
      startString = req.dateRange.trim()
      endString = req.dateRange.trim()   
    }

    const startDateMillis = new Date(startString).setHours(0, 0, 0, 0)
    const endDateMillis = new Date(endString).setHours(23, 59, 59, 999)

    if (isNaN(startDateMillis) || isNaN(endDateMillis)) return false
    return todayMillis >= startDateMillis && todayMillis <= endDateMillis
  })
)

const totalCuti = computed(() => sedangCuti.value.length)
const totalTerlambat = computed(() =>
  AttendanceLogs.value.filter(
    log => log.status === 'Terlambat' && log.date === today
  ).length
)
const pendingLeaves = computed(() => leaveRequests.value.filter(req => req.status === 'Menunggu'))
const totalHadir = computed(() => AttendanceLogs.value.filter(log => log.date === today).length)

const currentDate = ref(
  new Intl.DateTimeFormat('id-ID', { 
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
  }).format(new Date())
)

const weeklyStats = ref([
  { day: 'Sen', percent: 88 },
  { day: 'Sel', percent: 94 },
  { day: 'Rab', percent: 91 },
  { day: 'Kam', percent: 96 },
  { day: 'Jum', percent: 89 },
  { day: 'Sab', percent: 65 },
  { day: 'Min', percent: 40 },
])

const getInitials = (name: string) => {
  if (!name) return ''
  const words = name.trim().split(/\s+/)
  const firstWord = words[0] || ''
  const secondWord = words[1] || ''

  if (words.length >= 2) {
    return (firstWord.charAt(0) + secondWord.charAt(0)).toUpperCase()
  } else if (words.length === 1) {
    return firstWord.charAt(0).toUpperCase()
  }
  return ''
}
</script>

<style scoped>
.dashboard-analytics {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.summary-hero {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.hero-left h2 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 4px;
  letter-spacing: -0.01em;
}

.hero-desc {
  font-size: 13px;
  color: var(--text-muted);
}

.hero-date {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: var(--radius-btn);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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

.stat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
}

.stat-icon-wrap {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-blue { background-color: var(--badge-blue-bg); color: var(--badge-blue-text); }
.icon-green { background-color: var(--badge-green-bg); color: var(--badge-green-text); }
.icon-yellow { background-color: var(--badge-yellow-bg); color: var(--badge-yellow-text); }
.icon-red { background-color: var(--badge-red-bg); color: var(--badge-red-text); }

.stat-value {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-main);
  line-height: 1.1;
  margin-bottom: 6px;
  letter-spacing: -0.02em;
}

.text-green { color: var(--badge-green-text); }
.text-yellow { color: var(--badge-yellow-text); }
.text-red { color: var(--badge-red-text); }

.stat-note {
  font-size: 11px;
  color: var(--text-muted);
}

.dashboard-columns {
  display: grid;
  grid-template-columns: 1.7fr 1.3fr;
  gap: 20px;
}

.col-main, .col-side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.widget-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-card);
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  gap: 12px;
}

.card-header h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 2px;
}

.card-subtitle {
  font-size: 12px;
  color: var(--text-muted);
}

.badge-trend {
  padding: 4px 10px;
  border-radius: var(--radius-btn);
  font-size: 11px;
  font-weight: 600;
  background-color: var(--badge-green-bg);
  color: var(--badge-green-text);
  white-space: nowrap;
}

.link-btn {
  font-size: 12px;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
  white-space: nowrap;
}

.link-btn:hover {
  text-decoration: underline;
}

.chart-box {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 180px;
  padding-top: 16px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}

.bar-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  height: 100%;
  justify-content: flex-end;
  flex: 1;
}

.bar-track {
  width: 28px;
  height: 140px;
  background-color: var(--bg-subtle);
  border-radius: 6px 6px 0 0;
  position: relative;
  display: flex;
  align-items: flex-end;
}

.bar-bar {
  width: 100%;
  background-color: var(--primary);
  border-radius: 6px 6px 0 0;
  position: relative;
  transition: height 0.3s ease;
}

.bar-bar:hover {
  background-color: var(--primary-hover);
}

.bar-tip {
  position: absolute;
  bottom: calc(100% + 4px);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--text-main);
  color: var(--bg-card);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}

.bar-bar:hover .bar-tip {
  opacity: 1;
}

.bar-label {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 500;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-input);
}

.item-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-main);
  flex-shrink: 0;
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
}

.item-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
}

.item-meta {
  font-size: 11px;
  color: var(--text-muted);
}

.status-badge {
  padding: 3px 8px;
  border-radius: var(--radius-btn);
  font-size: 11px;
  font-weight: 600;
}

.status-badge.pending {
  background-color: var(--badge-yellow-bg);
  color: var(--badge-yellow-text);
}

.more-row {
  font-size: 11px;
  color: var(--text-muted);
  font-style: italic;
  padding: 4px 6px;
}

.empty-box {
  padding: 24px;
  text-align: center;
  color: var(--text-muted);
  font-size: 13px;
  background-color: var(--bg-subtle);
  border-radius: var(--radius-input);
  border: 1px dashed var(--border-color);
}

.announcement-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.note-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.note-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 5px;
  flex-shrink: 0;
}

.dot-blue { background-color: var(--primary); }
.dot-yellow { background-color: #eab308; }

.note-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.note-content strong {
  font-size: 13px;
  color: var(--text-main);
}

.note-content span {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.4;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .dashboard-columns {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>