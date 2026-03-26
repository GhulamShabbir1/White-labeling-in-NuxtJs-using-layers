<template>
  <div class="ubl-dashboard fade-in-up">
    <div class="ubl-hero">
      <div class="hero-content">
        <div class="hero-badge">UBL DIGITAL</div>
        <h1 class="hero-title">{{ userName }}</h1>
        <p class="hero-subtitle">
          Hello {{ userName }}, manage your finances with UBL's premium banking
          experience.
        </p>
      </div>
      <div class="hero-rings">
        <div class="ring r1"></div>
        <div class="ring r2"></div>
        <div class="ring r3"></div>
      </div>
    </div>

    <div class="ubl-stats">
      <div
        v-for="(stat, i) in stats"
        :key="i"
        class="ubl-stat"
        :style="{ animationDelay: `${i * 0.12}s` }"
      >
        <div class="stat-icon-wrap" v-html="stat.icon"></div>
        <div class="stat-detail">
          <span class="stat-val">{{ stat.value }}</span>
          <span class="stat-lbl">{{ stat.label }}</span>
        </div>
      </div>
    </div>

    <div class="ubl-grid">
      <div class="ubl-card transactions-card">
        <h3 class="card-title">
          <span class="title-bar"></span>
          Recent Transactions
        </h3>
        <div class="txn-list">
          <div v-for="(txn, i) in transactions" :key="i" class="txn-item">
            <div class="txn-left">
              <div class="txn-icon" :class="txn.type">
                <span v-html="txn.icon"></span>
              </div>
              <div class="txn-info">
                <span class="txn-name">{{ txn.name }}</span>
                <span class="txn-date">{{ txn.date }}</span>
              </div>
            </div>
            <span class="txn-amount" :class="txn.type">{{ txn.amount }}</span>
          </div>
        </div>
      </div>

      <div class="ubl-card promo-card">
        <h3 class="card-title">
          <span class="title-bar"></span>
          UBL Offers
        </h3>
        <div class="promo-list">
          <div v-for="(promo, i) in promos" :key="i" class="promo-item">
            <div class="promo-badge">{{ promo.badge }}</div>
            <h4 class="promo-title">{{ promo.title }}</h4>
            <p class="promo-desc">{{ promo.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth();
const userName = computed(() => user.value?.name?.split(" ")[0] ?? "User");

const stats = [
  {
    label: "Available Balance",
    value: "PKR 1,850,000",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
  },
  {
    label: "Credit Card Due",
    value: "PKR 45,200",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  },
  {
    label: "UBL Points",
    value: "8,920",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  },
];

const transactions = [
  {
    name: "Grocery Store",
    date: "Today, 2:30 PM",
    amount: "-PKR 3,200",
    type: "debit",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  },
  {
    name: "Salary Credit",
    date: "Mar 20, 2026",
    amount: "+PKR 250,000",
    type: "credit",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  },
  {
    name: "Electricity Bill",
    date: "Mar 18, 2026",
    amount: "-PKR 8,500",
    type: "debit",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  },
  {
    name: "Online Transfer",
    date: "Mar 15, 2026",
    amount: "-PKR 50,000",
    type: "debit",
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  },
];

const promos = [
  {
    badge: "NEW",
    title: "UBL Visa Platinum",
    desc: "Get 5x reward points on dining & travel.",
  },
  {
    badge: "HOT",
    title: "0% Installment Plan",
    desc: "Shop & pay in 12 easy installments.",
  },
  {
    badge: "SAVE",
    title: "UBL Digital Savings",
    desc: "Earn 11% annual profit on savings.",
  },
];
</script>

<style scoped>
.ubl-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ubl-hero {
  background: linear-gradient(135deg, #0033a0 0%, #4d90fe 100%);
  border-radius: var(--radius-xl);
  padding: 40px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(0, 51, 160, 0.3);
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

.hero-rings {
  position: absolute;
  right: 60px;
  top: 50%;
  transform: translateY(-50%);
}

.ring {
  position: absolute;
  border: 2px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
}

.r1 {
  width: 120px;
  height: 120px;
  top: -60px;
  left: -60px;
  animation: pulse 5s ease infinite;
}
.r2 {
  width: 80px;
  height: 80px;
  top: -40px;
  left: -40px;
  animation: pulse 5s ease infinite 0.7s;
}
.r3 {
  width: 40px;
  height: 40px;
  top: -20px;
  left: -20px;
  animation: pulse 5s ease infinite 1.4s;
}

.ubl-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.ubl-stat {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  animation: fadeInUp 0.5s ease both;
  transition: all var(--transition-base);
  border-left: 4px solid #0033a0;
}

.ubl-stat:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.stat-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: #f0f4fc;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0033a0;
  flex-shrink: 0;
}

.stat-detail {
  display: flex;
  flex-direction: column;
}

.stat-val {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
}

.stat-lbl {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.ubl-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px;
}

.ubl-card {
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

.title-bar {
  width: 4px;
  height: 18px;
  background: #0033a0;
  border-radius: 2px;
}

.txn-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.txn-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.txn-item:last-child {
  border-bottom: none;
}

.txn-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.txn-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.txn-icon.debit {
  background: #fef2f2;
  color: #dc2626;
}

.txn-icon.credit {
  background: #ecfdf5;
  color: #059669;
}

.txn-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  display: block;
}

.txn-date {
  font-size: 11px;
  color: var(--color-text-muted);
}

.txn-amount {
  font-size: 14px;
  font-weight: 700;
}

.txn-amount.debit {
  color: #dc2626;
}
.txn-amount.credit {
  color: #059669;
}

.promo-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.promo-item {
  padding: 18px;
  border-radius: var(--radius-md);
  background: #f0f4fc;
  transition: all var(--transition-base);
}

.promo-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.promo-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #0033a0;
  color: white;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.promo-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.promo-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.4;
}

@media (max-width: 1024px) {
  .ubl-stats {
    grid-template-columns: 1fr;
  }
  .ubl-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .ubl-hero {
    padding: 24px;
  }
  .hero-title {
    font-size: 24px;
  }
  .hero-rings {
    display: none;
  }
}
</style>
