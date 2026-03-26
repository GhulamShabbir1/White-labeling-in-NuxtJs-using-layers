<template>
  <div class="app-layout">
    <Navbar />
    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { brandConfig, applyTheme } = useCustomization()

watch(brandConfig, () => {
  applyTheme()
}, { immediate: true, deep: true })
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 32px 24px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 768px) {
  .main-content {
    padding: 20px 16px;
  }
}
</style>
