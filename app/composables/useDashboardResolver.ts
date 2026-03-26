import {
  DashboardContent,
  HblDashboard,
  PsoDashboard,
  UblDashboard,
} from '#components'

const dashboardComponents = {
  hbl: HblDashboard,
  ubl: UblDashboard,
  pso: PsoDashboard,
  default: DashboardContent,
} as const

export const useDashboardResolver = () => {
  const { activeKey } = useCustomization()

  const resolvedDashboardComponent = computed(() => {
    if (!activeKey.value) {
      return dashboardComponents.default
    }

    return dashboardComponents[activeKey.value as keyof typeof dashboardComponents] ?? dashboardComponents.default
  })

  return {
    resolvedDashboardComponent,
  }
}
