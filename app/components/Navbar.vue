<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <div class="navbar-brand">
        <div class="logo-wrapper">
          <img
            :src="brandConfig.logo"
            :alt="brandConfig.name + ' Logo'"
            class="logo"
            @error="onLogoError"
          />
        </div>
        <div class="brand-info">
          <span class="brand-name">{{ brandConfig.name }}</span>
          <span class="brand-tagline">{{ brandConfig.tagline }}</span>
        </div>
      </div>

      <div class="navbar-actions">
        <div class="user-info">
          <div class="user-avatar">
            {{ userInitials }}
          </div>
          <div class="user-details">
            <span class="user-name">{{ userName }}</span>
            <span class="user-email">{{ userEmail }}</span>
          </div>
        </div>
        <button class="btn-logout" @click="logout" title="Sign out">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { logout, user } = useAuth()
const { brandConfig } = useCustomization()

const userName = computed(() => user.value?.name ?? 'Guest')
const userEmail = computed(() => user.value?.email ?? '')
const userInitials = computed(() => {
  const name = userName.value
  const parts = name.split(' ')
  return parts.map(p => p[0]).join('').toUpperCase().slice(0, 2)
})

const onLogoError = (e: Event) => {
  const img = e.target as HTMLImageElement
  img.src = '/brands/default-logo.svg'
}
</script>

<style scoped>
.navbar {
  background: var(--color-surface);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.92);
  transition: all var(--transition-base);
}

.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-wrapper {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  padding: 6px;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-base);
}

.logo-wrapper:hover {
  transform: scale(1.05);
}

.logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.3px;
  line-height: 1.2;
}

.brand-tagline {
  font-size: 11px;
  color: var(--color-text-muted);
  font-weight: 400;
  letter-spacing: 0.2px;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  border-radius: var(--radius-md);
  background: var(--color-background);
  transition: all var(--transition-fast);
}

.user-info:hover {
  box-shadow: var(--shadow-sm);
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--gradient-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.2;
}

.user-email {
  font-size: 11px;
  color: var(--color-text-muted);
}

.btn-logout {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: all var(--transition-fast);
  border: 1px solid transparent;
}

.btn-logout:hover {
  color: #dc2626;
  background: #fef2f2;
  border-color: #fecaca;
}

@media (max-width: 768px) {
  .navbar-inner {
    padding: 0 16px;
    height: 60px;
  }

  .brand-tagline,
  .user-details {
    display: none;
  }

  .user-info {
    padding: 4px;
    background: transparent;
  }

  .btn-logout span {
    display: none;
  }

  .btn-logout {
    padding: 8px;
  }
}
</style>
