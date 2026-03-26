<template>
  <div class="dashboard-page">
    <component :is="resolvedDashboardComponent" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  middleware: 'auth',
})

const { resolvedDashboardComponent } = useDashboardResolver()
</script>

<style scoped>
.dashboard-page {
  animation: fadeIn 0.4s ease;
}
</style>
