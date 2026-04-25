import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A]">
      <Sidebar />
      <TopBar />
      {/* Main content - pt-16 adds padding-top to account for fixed TopBar height */}
      <main className="ml-64 pt-16 min-h-screen">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
