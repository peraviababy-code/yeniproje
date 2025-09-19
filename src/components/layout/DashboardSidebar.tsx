import { NavLink, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  BarChart3, 
  FileSpreadsheet, 
  Users, 
  Settings,
  ChevronDown,
  UserCog,
  Tags
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import logo from "@/assets/logo.png";

const mainMenuItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Raporlar", url: "/reports", icon: BarChart3 },
  { title: "Veriler", url: "/data", icon: FileSpreadsheet },
];

const settingsItems = [
  { title: "Kullanıcılar", url: "/settings/users", icon: Users },
  { title: "Kullanıcı Rolleri", url: "/settings/roles", icon: UserCog },
  { title: "Tanımlamalar", url: "/settings/definitions", icon: Tags },
];

export function DashboardSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const collapsed = state === "collapsed";

  const isActive = (path: string) => location.pathname === path;
  const isSettingsOpen = settingsItems.some((item) => isActive(item.url));

  const getNavCls = (isActive: boolean) =>
    isActive 
      ? "bg-gradient-primary text-primary-foreground shadow-glass-sm" 
      : "hover:bg-accent/20 text-foreground";

  return (
    <Sidebar className={collapsed ? "w-16" : "w-64"}>
      <SidebarContent className="bg-gradient-glass backdrop-blur-glass border-r border-card-border">
        {/* Logo Header */}
        <div className="p-4 border-b border-card-border">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Gerçek Kozmetik" 
              className="w-8 h-8 rounded-full"
            />
            {!collapsed && (
              <div>
                <h2 className="font-bold text-sm text-foreground">Gerçek Kozmetik</h2>
                <p className="text-xs text-muted-foreground">Raporlama Sistemi</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Ana Menü
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span className="font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Settings Group */}
        <SidebarGroup className="mt-auto">
          <Collapsible open={isSettingsOpen}>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className={getNavCls(isSettingsOpen)}>
                <Settings className="h-4 w-4" />
                {!collapsed && (
                  <>
                    <span className="font-medium">Ayarlar</span>
                    <ChevronDown className="ml-auto h-4 w-4 transition-transform duration-200" />
                  </>
                )}
              </SidebarMenuButton>
            </CollapsibleTrigger>
            
            {!collapsed && (
              <CollapsibleContent className="pl-4">
                <SidebarMenu>
                  {settingsItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                          <item.icon className="h-4 w-4" />
                          <span className="text-sm">{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </CollapsibleContent>
            )}
          </Collapsible>
        </SidebarGroup>

        {/* Sidebar Toggle */}
        <div className="p-4 border-t border-card-border">
          <SidebarTrigger className="w-full justify-start bg-gradient-glass hover:bg-accent/20" />
        </div>
      </SidebarContent>
    </Sidebar>
  );
}