<template>
  <div class="dashboard-content fade-in-up">
    <div class="welcome-section">
      <div class="welcome-card">
        <div class="welcome-text">
          <h1 class="welcome-title">
            Welcome back, <span class="highlight">{{ userName }}</span>
          </h1>
          <p class="welcome-subtitle">
            {{ brandConfig.tagline }}
          </p>
        </div>
        <div class="welcome-graphic">
          <div class="graphic-circle c1"></div>
          <div class="graphic-circle c2"></div>
          <div class="graphic-circle c3"></div>
        </div>
      </div>
    </div>

    <div class="stats-grid">
      <div
        v-for="(stat, i) in stats"
        :key="stat.label"
        class="stat-card"
        :style="{ animationDelay: `${i * 0.1}s` }"
      >
        <div class="stat-icon" v-html="stat.icon"></div>
        <div class="stat-info">
          <span class="stat-value">{{ stat.value }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
        <div class="stat-trend" :class="stat.trend">
          <span>{{ stat.change }}</span>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card activity-card">
        <h3 class="card-title">Recent Activity</h3>
        <div class="activity-list">
          <div
            v-for="(item, i) in activities"
            :key="i"
            class="activity-item"
            :style="{ animationDelay: `${i * 0.08}s` }"
          >
            <div class="activity-dot"></div>
            <div class="activity-info">
              <span class="activity-text">{{ item.text }}</span>
              <span class="activity-time">{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card quick-actions-card">
        <h3 class="card-title">Quick Actions</h3>
        <div class="actions-grid">
          <button
            v-for="action in actions"
            :key="action.label"
            class="action-btn"
          >
            <span class="action-icon" v-html="action.icon"></span>
            <span class="action-label">{{ action.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
const { brandConfig } = useCustomization()

const userName = computed(() => user.value?.name?.split(' ')[0] ?? 'User')

const stats = [
  {
    label: 'Total Balance',
    value: '$24,580',
    change: '+12.5%',
    trend: 'up',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
  },
  {
    label: 'Transactions',
    value: '1,248',
    change: '+8.2%',
    trend: 'up',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  },
  {
    label: 'Active Accounts',
    value: '3',
    change: '+1',
    trend: 'up',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  },
  {
    label: 'Pending',
    value: '7',
    change: '-2',
    trend: 'down',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  },
]

const activities = [
  { text: 'Fund transfer completed — $2,500', time: '2 min ago' },
  { text: 'Bill payment processed', time: '1 hour ago' },
  { text: 'New device login detected', time: '3 hours ago' },
  { text: 'Statement downloaded', time: 'Yesterday' },
  { text: 'Password updated successfully', time: '2 days ago' },
]

const actions = [
  {
    label: 'Transfer',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  },
  {
    label: 'Pay Bills',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  },
  {
    label: 'Statements',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  },
  {
    label: 'Settings',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  },
]
</script>

<style scoped>
.dashboard-content {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.welcome-card {
  background: var(--gradient-primary);
  border-radius: var(--radius-xl);
  padding: 36px 40px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  position: relative;
  box-shadow: var(--shadow-lg);
}

.welcome-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.highlight {
  opacity: 0.9;
}

.welcome-subtitle {
  font-size: 15px;
  opacity: 0.85;
  font-weight: 400;
}

.welcome-graphic {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.graphic-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.c1 {
  width: 120px; height: 120px; top: 0; left: 0;
  animation: pulse 4s ease-in-out infinite;
}

.c2 {
  width: 80px; height: 80px; top: 20px; left: 20px;
  background: rgba(255, 255, 255, 0.15);
  animation: pulse 4s ease-in-out infinite 0.5s;
}

.c3 {
  width: 40px; height: 40px; top: 40px; left: 40px;
  background: rgba(255, 255, 255, 0.2);
  animation: pulse 4s ease-in-out infinite 1s;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(0, 0, 0, 0.04);
  transition: all var(--transition-base);
  animation: fadeInUp 0.5s ease both;
  position: relative;
  overflow: hidden;
}

.stat-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--gradient-primary);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.stat-card:hover::after {
  opacity: 1;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--color-background);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  flex-shrink: 0;
}

.stat-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.stat-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 20px;
}

.stat-trend.up {
  color: #059669;
  background: #ecfdf5;
}

.stat-trend.down {
  color: #dc2626;
  background: #fef2f2;
}

.content-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 20px;
  letter-spacing: -0.3px;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  animation: fadeIn 0.4s ease both;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  flex-shrink: 0;
}

.activity-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 1;
}

.activity-text {
  font-size: 14px;
  color: var(--color-text);
  font-weight: 500;
}

.activity-time {
  font-size: 12px;
  color: var(--color-text-muted);
  white-space: nowrap;
  margin-left: 12px;
}

.actions-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 22px 16px;
  border-radius: var(--radius-md);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
  transition: all var(--transition-base);
  border: 1px solid transparent;
}

.action-btn:hover {
  background: var(--color-surface);
  border-color: var(--color-primary-light);
  color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.action-icon {
  color: var(--color-primary);
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .welcome-card {
    padding: 24px;
    flex-direction: column;
    text-align: center;
  }

  .welcome-title {
    font-size: 22px;
  }

  .welcome-graphic {
    display: none;
  }

  .activity-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  .activity-time {
    margin-left: 0;
  }
}
</style>
