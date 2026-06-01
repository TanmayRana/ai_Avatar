import SidebarPages from "@/components/SidebarPages/Sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SidebarPages>{children}</SidebarPages>
}
