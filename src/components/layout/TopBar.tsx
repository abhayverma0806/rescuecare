import { Search, Bell, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";

export function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-white/80 dark:bg-white/5 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 z-20">
      <div className="flex items-center justify-between h-full px-6">
        {/* Search */}
        <div className="relative">
          <div className={`flex items-center transition-all duration-300 ${searchOpen ? "w-80" : "w-10"}`}>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
            >
              <Search size={20} />
            </button>
            {searchOpen && (
              <input
                type="text"
                placeholder="Search tasks, volunteers..."
                className="ml-2 flex-1 bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20 rounded-lg px-4 py-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 transition-all">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* User Avatar */}
          <div className="ml-2 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {user?.name?.charAt(0) || "A"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
