<template>
  <div class="hbl-dashboard fade-in-up">
    <div class="hbl-hero">
      <div class="hero-content">
        <div class="hero-badge">HBL BANKING</div>
        <h1 class="hero-title">Jahan Imkaan</h1>
        <p class="hero-subtitle">Welcome back, {{ userName }}. Your HBL accounts are secure and up to date.</p>
      </div>
      <div class="hero-pattern">
        <div class="hex hex-1"></div>
        <div class="hex hex-2"></div>
        <div class="hex hex-3"></div>
      </div>
    </div>

    <div class="hbl-stats">
      <div class="hbl-stat-card" v-for="(stat, i) in stats" :key="i" :style="{ animationDelay: `${i * 0.1}s` }">
        <div class="stat-accent"></div>
        <div class="stat-body">
          <span class="stat-label">{{ stat.label }}</span>
          <span class="stat-value">{{ stat.value }}</span>
          <span class="stat-sub" :class="stat.trend">{{ stat.change }}</span>
        </div>
      </div>
    </div>

    <div class="hbl-grid">
      <div class="hbl-card accounts-card">
        <h3 class="card-header">
          <span class="card-dot"></span>
          Your Accounts
        </h3>
        <div class="accounts-list">
          <div v-for="(acc, i) in accounts" :key="i" class="account-row">
            <div class="account-info">
              <span class="account-type">{{ acc.type }}</span>
              <span class="account-number">{{ acc.number }}</span>
            </div>
            <span class="account-balance">{{ acc.balance }}</span>
          </div>
        </div>
      </div>

      <div class="hbl-card services-card">
        <h3 class="card-header">
          <span class="card-dot"></span>
          Quick Services
        </h3>
        <div class="services-grid">
          <button v-for="svc in services" :key="svc.label" class="service-btn">
            <span class="service-icon" v-html="svc.icon"></span>
            <span>{{ svc.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
const userName = computed(() => user.value?.name?.split(' ')[0] ?? 'User')

const stats = [
  { label: 'Current Balance', value: 'PKR 2,450,000', change: '+5.2%', trend: 'up' },
  { label: 'Savings Account', value: 'PKR 890,000', change: '+2.1%', trend: 'up' },
  { label: 'Monthly Spend', value: 'PKR 125,000', change: '-8.3%', trend: 'down' },
  { label: 'Rewards Points', value: '12,450', change: '+340', trend: 'up' },
]

const accounts = [
  { type: 'Current Account', number: '**** **** **** 4521', balance: 'PKR 2,450,000' },
  { type: 'Savings Account', number: '**** **** **** 7834', balance: 'PKR 890,000' },
  { type: 'HBL Konnect', number: '**** **** **** 1290', balance: 'PKR 45,000' },
]

const services = [
  { label: 'Fund Transfer', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' },
  { label: 'Bill Payment', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>' },
  { label: 'Mobile Top-up', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>' },
  { label: 'Investments', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' },
]
</script>

<style scoped>
.hbl-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hbl-hero {
  background: linear-gradient(135deg, #006747 0%, #00c853 100%);
  border-radius: var(--radius-xl);
  padding: 40px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(0, 103, 71, 0.3);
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

.hero-pattern {
  position: absolute;
  right: 40px;
  top: 50%;
  transform: translateY(-50%);
}

.hex {
  position: absolute;
  width: 80px;
  height: 80px;
  border: 2px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  transform: rotate(45deg);
}

.hex-1 { top: -40px; left: 0; animation: pulse 4s ease infinite; }
.hex-2 { top: 0; left: 50px; width: 60px; height: 60px; animation: pulse 4s ease infinite 0.5s; }
.hex-3 { top: -60px; left: 80px; width: 40px; height: 40px; animation: pulse 4s ease infinite 1s; }

.hbl-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.hbl-stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  animation: fadeInUp 0.5s ease both;
  transition: all var(--transition-base);
}

.hbl-stat-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.stat-accent {
  height: 3px;
  background: linear-gradient(90deg, #006747, #00c853);
}

.stat-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 12px;
  color: var(--color-text-muted);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.stat-sub {
  font-size: 12px;
  font-weight: 600;
}

.stat-sub.up { color: #059669; }
.stat-sub.down { color: #dc2626; }

.hbl-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px;
}

.hbl-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-sm);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 20px;
  color: var(--color-text);
}

.card-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #006747;
}

.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.account-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.account-row:last-child {
  border-bottom: none;
}

.account-type {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  display: block;
}

.account-number {
  font-size: 12px;
  color: var(--color-text-muted);
  font-family: 'Courier New', monospace;
}

.account-balance {
  font-size: 14px;
  font-weight: 700;
  color: #006747;
}

.services-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.service-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  border-radius: var(--radius-md);
  background: #f0faf5;
  color: #006747;
  font-size: 12px;
  font-weight: 600;
  transition: all var(--transition-base);
}

.service-btn:hover {
  background: #006747;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 103, 71, 0.2);
}

@media (max-width: 1024px) {
  .hbl-stats { grid-template-columns: repeat(2, 1fr); }
  .hbl-grid { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .hbl-stats { grid-template-columns: 1fr; }
  .hbl-hero { padding: 24px; }
  .hero-title { font-size: 24px; }
  .hero-pattern { display: none; }
}
</style>
