import {
  Sidebar,
  SidebarContent,
} from "@/components/ui/sidebar"
import MainNav from "./main-nav"


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props} variant="sidebar"
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
    >
      {/* <SidebarHeader> */}
      {/*   <TeamSwitcher /> */}
      {/* </SidebarHeader> */}
      <SidebarContent className="bg-background">
        {/* <ProjectsNav projects={data} /> */}
        <MainNav />
      </SidebarContent>
      {/* <SidebarFooter> */}
      {/*   <SidebarMenu> */}
      {/*     <SidebarMenuItem> */}
      {/*       <SettingsButton /> */}
      {/*     </SidebarMenuItem> */}
      {/*   </SidebarMenu> */}
      {/*   <NavUserWrapper /> */}
      {/* </SidebarFooter> */}
    </Sidebar>
  )
}

