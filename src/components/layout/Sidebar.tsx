import { NavLink } from "react-router-dom";
import { LayoutDashboard, ClipboardList, UserCheck, User, Shield, LogOut } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export function Sidebar() {
  const { user, logout } = useAuth();

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/tasks", icon: ClipboardList, label: "Tasks" },
    { to: "/my-tasks", icon: UserCheck, label: "My Tasks" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  const adminItems = [
    { to: "/admin", icon: Shield, label: "Admin" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white/80 dark:bg-white/5 backdrop-blur-xl border-r border-gray-200 dark:border-white/10 z-30">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-white/10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
            RescueCore
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400"
                    : "text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white"
                }`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}

          {user?.isAdmin && (
            <>
              <div className="h-px bg-gray-200 dark:bg-white/10 my-4" />
              {adminItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400"
                        : "text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white"
                    }`
                  }
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </>
          )}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200 dark:border-white/10">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-300"
          >
            <LogOut size={20} />
            <span className="text-sm">Logout</span>
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-t border-gray-200 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
              <span className="text-white font-semibold">
                {user?.name?.charAt(0) || "A"}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white text-sm font-medium truncate">{user?.name || "Abhay Verma"}</p>
              <p className="text-gray-500 dark:text-white/40 text-xs truncate">{user?.email || "user@example.com"}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
