<template>
  <div class="pso-dashboard fade-in-up">
    <div class="pso-hero">
      <div class="hero-content">
        <div class="hero-badge">PSO ENERGY</div>
        <h1 class="hero-title">Fueling Progress</h1>
        <p class="hero-subtitle">Welcome {{ userName }}. Monitor your fuel stations and energy operations in real-time.</p>
      </div>
      <div class="hero-flames">
        <div class="flame f1"></div>
        <div class="flame f2"></div>
        <div class="flame f3"></div>
      </div>
    </div>

    <div class="pso-stats">
      <div v-for="(stat, i) in stats" :key="i" class="pso-stat" :style="{ animationDelay: `${i * 0.1}s` }">
        <div class="stat-ring">
          <svg width="52" height="52" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(212,39,46,0.1)" stroke-width="4" />
            <circle cx="26" cy="26" r="22" fill="none" stroke="#d4272e" stroke-width="4"
              :stroke-dasharray="`${stat.pct * 1.38} 200`" stroke-linecap="round"
              transform="rotate(-90 26 26)" />
          </svg>
          <span class="ring-pct">{{ stat.pct }}%</span>
        </div>
        <div class="stat-detail">
          <span class="stat-val">{{ stat.value }}</span>
          <span class="stat-lbl">{{ stat.label }}</span>
        </div>
      </div>
    </div>

    <div class="pso-grid">
      <div class="pso-card stations-card">
        <h3 class="card-title">
          <span class="title-dot"></span>
          Fuel Stations
        </h3>
        <div class="stations-list">
          <div v-for="(station, i) in stations" :key="i" class="station-row">
            <div class="station-info">
              <span class="station-name">{{ station.name }}</span>
              <span class="station-loc">{{ station.location }}</span>
            </div>
            <div class="station-status" :class="station.status">
              {{ station.status }}
            </div>
          </div>
        </div>
      </div>

      <div class="pso-card metrics-card">
        <h3 class="card-title">
          <span class="title-dot"></span>
          Today's Metrics
        </h3>
        <div class="metrics-list">
          <div v-for="(m, i) in metrics" :key="i" class="metric-row">
            <span class="metric-label">{{ m.label }}</span>
            <div class="metric-bar-wrapper">
              <div class="metric-bar" :style="{ width: m.pct + '%' }"></div>
            </div>
            <span class="metric-value">{{ m.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
const userName = computed(() => user.value?.name?.split(' ')[0] ?? 'Operator')

const stats = [
  { label: 'Diesel Supply', value: '42,500 L', pct: 78 },
  { label: 'Petrol Supply', value: '38,200 L', pct: 65 },
  { label: 'CNG Reserve', value: '15,800 kg', pct: 45 },
  { label: 'Efficiency', value: '92.4%', pct: 92 },
]

const stations = [
  { name: 'PSO Clifton Hub', location: 'Karachi, Sindh', status: 'active' },
  { name: 'PSO Blue Area', location: 'Islamabad, ICT', status: 'active' },
  { name: 'PSO Mall Road', location: 'Lahore, Punjab', status: 'maintenance' },
  { name: 'PSO University Road', location: 'Peshawar, KPK', status: 'active' },
]

const metrics = [
  { label: 'Revenue', value: 'PKR 8.2M', pct: 82 },
  { label: 'Deliveries', value: '156', pct: 72 },
  { label: 'Utilization', value: '89%', pct: 89 },
  { label: 'Safety Score', value: '97/100', pct: 97 },
]
</script>

<style scoped>
.pso-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.pso-hero {
  background: linear-gradient(135deg, #d4272e 0%, #ff6b35 100%);
  border-radius: var(--radius-xl);
  padding: 40px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(212, 39, 46, 0.3);
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  padding: 5px 14px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 16px;
}

.hero-title {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.hero-subtitle {
  font-size: 15px;
  opacity: 0.85;
  max-width: 500px;
}

.hero-flames {
  position: absolute;
  right: 50px;
  bottom: 0;
}

.flame {
  position: absolute;
  width: 30px;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  background: rgba(255, 255, 255, 0.1);
}

.f1 { height: 80px; bottom: 0; left: 0; animation: pulse 3s ease infinite; }
.f2 { height: 60px; bottom: 0; left: 40px; animation: pulse 3s ease infinite 0.4s; }
.f3 { height: 100px; bottom: 0; left: 80px; animation: pulse 3s ease infinite 0.8s; }

.pso-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.pso-stat {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  animation: fadeInUp 0.5s ease both;
  transition: all var(--transition-base);
}

.pso-stat:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.stat-ring {
  position: relative;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}

.ring-pct {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #d4272e;
}

.stat-detail {
  display: flex;
  flex-direction: column;
}

.stat-val {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
}

.stat-lbl {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.pso-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 24px;
}

.pso-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-sm);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 20px;
}

.title-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d4272e;
}

.stations-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.station-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.station-row:last-child { border-bottom: none; }

.station-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  display: block;
}

.station-loc {
  font-size: 12px;
  color: var(--color-text-muted);
}

.station-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
}

.station-status.active {
  background: #ecfdf5;
  color: #059669;
}

.station-status.maintenance {
  background: #fffbeb;
  color: #d97706;
}

.metrics-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.metric-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.metric-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  min-width: 80px;
}

.metric-bar-wrapper {
  flex: 1;
  height: 8px;
  background: rgba(212, 39, 46, 0.08);
  border-radius: 4px;
  overflow: hidden;
}

.metric-bar {
  height: 100%;
  background: linear-gradient(90deg, #d4272e, #ff6b35);
  border-radius: 4px;
  transition: width 1s ease;
}

.metric-value {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text);
  min-width: 70px;
  text-align: right;
}

@media (max-width: 1024px) {
  .pso-stats { grid-template-columns: repeat(2, 1fr); }
  .pso-grid { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .pso-stats { grid-template-columns: 1fr; }
  .pso-hero { padding: 24px; }
  .hero-title { font-size: 24px; }
  .hero-flames { display: none; }
}
</style>
