"use client"

import { AppLayout } from "@/components/app-layout" // Added AppLayout import
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard"

export default function AnalyticsPage() {
  return (
    <AppLayout>
      {" "}
      {/* Wrapped content in AppLayout for consistent sidebar and header */}
      <AnalyticsDashboard />
    </AppLayout>
  )
}
