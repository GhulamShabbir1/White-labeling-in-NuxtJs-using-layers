<template>
  <div class="login-page">
    <div class="login-backdrop">
      <div class="shape s1"></div>
      <div class="shape s2"></div>
      <div class="shape s3"></div>
    </div>

    <div class="login-container fade-in-up">
      <div class="login-card">
        <div class="login-header">
          <div class="login-logo">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 class="login-title">Welcome Back</h1>
          <p class="login-subtitle">Sign in to access your personalized dashboard</p>
        </div>

        <form class="login-form" @submit.prevent="handleLogin">
          <div v-if="error" class="error-alert fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <span>{{ error }}</span>
          </div>

          <div class="form-group">
            <label for="email" class="form-label">Email Address</label>
            <div class="input-wrapper">
              <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <input
                id="email"
                v-model="email"
                type="email"
                placeholder="you@example.com"
                class="form-input"
                required
                autocomplete="email"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="password" class="form-label">Password</label>
            <div class="input-wrapper">
              <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                id="password"
                v-model="password"
                type="password"
                placeholder="Enter your password"
                class="form-input"
                required
                autocomplete="current-password"
              />
            </div>
          </div>

          <button
            type="submit"
            class="btn-login"
            :disabled="isLoading"
          >
            <span v-if="isLoading" class="spinner"></span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="login-footer">
          <p class="demo-hint">Demo accounts:</p>
          <div class="demo-accounts">
            <button
              v-for="account in demoAccounts"
              :key="account.email"
              class="demo-chip"
              @click="fillDemo(account)"
            >
              <span class="demo-dot" :style="{ background: account.color }"></span>
              {{ account.label }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const email = ref('')
const password = ref('')
const { login, isLoading, error } = useAuth()

const handleLogin = async () => {
  await login(email.value, password.value)
}

const demoAccounts = [
  { label: 'HBL', email: 'hbl@user.com', password: '1234', color: '#006747' },
  { label: 'UBL', email: 'ubl@user.com', password: '1234', color: '#0033a0' },
  { label: 'PSO', email: 'pso@user.com', password: '1234', color: '#d4272e' },
  { label: 'Default', email: 'default@user.com', password: '1234', color: '#6366f1' },
  { label: 'Hassaan', email: 'hassaan@user.com', password: '1234', color: '#6366f1' },
]

const fillDemo = (account: { email: string; password: string }) => {
  email.value = account.email
  password.value = account.password
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  padding: 24px;
}

.login-backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.15;
}

.s1 {
  width: 500px;
  height: 500px;
  background: #fff;
  top: -200px;
  right: -100px;
  animation: pulse 8s ease-in-out infinite;
}

.s2 {
  width: 350px;
  height: 350px;
  background: #fff;
  bottom: -100px;
  left: -80px;
  animation: pulse 6s ease-in-out infinite 1s;
}

.s3 {
  width: 200px;
  height: 200px;
  background: #fff;
  top: 50%;
  left: 60%;
  animation: pulse 5s ease-in-out infinite 2s;
}

.login-container {
  width: 100%;
  max-width: 440px;
  z-index: 1;
}

.login-card {
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  padding: 44px 40px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.login-logo {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto 20px;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.35);
}

.login-title {
  font-size: 26px;
  font-weight: 800;
  color: #1e1b4b;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 14px;
  color: #6b7280;
  font-weight: 400;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: #fef2f2;
  color: #dc2626;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid #fecaca;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  letter-spacing: 0.2px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: #9ca3af;
  pointer-events: none;
  transition: color var(--transition-fast);
}

.form-input {
  width: 100%;
  padding: 13px 14px 13px 44px;
  border: 2px solid #e5e7eb;
  border-radius: var(--radius-md);
  font-size: 14px;
  color: #1f2937;
  background: #fafafa;
  transition: all var(--transition-fast);
}

.form-input::placeholder {
  color: #9ca3af;
}

.form-input:focus {
  border-color: #667eea;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
}

.form-input:focus + .input-icon,
.form-input:focus ~ .input-icon {
  color: #667eea;
}

.input-wrapper:focus-within .input-icon {
  color: #667eea;
}

.btn-login {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.spinner {
  width: 22px;
  height: 22px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.login-footer {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.demo-hint {
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
  margin-bottom: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.demo-accounts {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
}

.demo-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #4b5563;
  background: #f3f4f6;
  transition: all var(--transition-fast);
  border: 1px solid transparent;
}

.demo-chip:hover {
  background: #e5e7eb;
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.demo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

@media (max-width: 480px) {
  .login-card {
    padding: 32px 24px;
  }

  .login-title {
    font-size: 22px;
  }
}
</style>
