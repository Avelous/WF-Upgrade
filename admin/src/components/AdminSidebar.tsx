import { useState } from "react";
import {
  Home,
  Package,
  Key,
  Users,
  TrendingUp,
  DollarSign,
  Mail,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface AdminSidebarProps {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
}

export function AdminSidebar({ activeMenu, onMenuChange }: AdminSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "products", label: "Products", icon: Package },
    { id: "licenses", label: "Licenses", icon: Key },
    { id: "users", label: "Users", icon: Users },
    { id: "affiliates", label: "Affiliates", icon: TrendingUp },
    { id: "withdrawals", label: "Withdrawals", icon: DollarSign },
    { id: "email", label: "Email Campaigns", icon: Mail },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#0E274D] text-white rounded-lg"
      >
        {isCollapsed ? <Menu className="w-6 h-6" /> : <X className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-[#0E274D] text-white transition-all duration-300 z-40 ${
          isCollapsed ? "-translate-x-full lg:translate-x-0 lg:w-20" : "w-64"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            {!isCollapsed && (
              <h2 className="text-white">
                Wealthflow <span className="text-[#10b981]">Admin</span>
              </h2>
            )}
            {isCollapsed && <div className="text-center text-2xl">W</div>}
          </div>

          {/* Admin Info */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 bg-[#3b82f6]">
                <AvatarFallback className="bg-[#3b82f6] text-white">AD</AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">Admin User</p>
                  <p className="text-xs text-white/60 truncate">admin@wealthflow.ai</p>
                </div>
              )}
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onMenuChange(item.id)}
                  className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${
                    isActive
                      ? "bg-white/10 border-l-4 border-[#3b82f6] text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span className="text-sm">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <Button
              variant="ghost"
              className={`w-full justify-start text-white/70 hover:text-white hover:bg-white/5 ${
                isCollapsed ? "px-2" : ""
              }`}
            >
              <LogOut className="w-5 h-5" />
              {!isCollapsed && <span className="ml-3">Logout</span>}
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {!isCollapsed && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsCollapsed(true)}
        />
      )}
    </>
  );
}
