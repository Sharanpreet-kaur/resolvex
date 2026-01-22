import React, { useState } from "react";

import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  LogOut,
  User
} from "lucide-react";

export default function DashboardLayout({ title, children }) {
  const [openProfile, setOpenProfile] = useState(false);

  const menuItems = [
    { icon: <LayoutDashboard size={18} />, label: "Dashboard", active: true },
    { icon: <Ticket size={18} />, label: "Issues" },
    { icon: <PlusCircle size={18} />, label: "Create Issue" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed h-full flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shadow">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <span className="text-lg font-extrabold text-slate-900">
            ResolveX
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                item.active
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {title}
            </h1>
            <p className="text-xs text-slate-500">
              Welcome back, here is what needs your attention.
            </p>
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="h-9 w-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow hover:opacity-90 transition"
            >
              S
            </button>

            {openProfile && (
              <div className="absolute right-0 mt-3 w-44 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50">
                <button className="w-full px-4 py-2.5 text-sm text-left hover:bg-slate-50 flex items-center gap-2">
                  <User size={16} />
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-sm text-left text-red-500 hover:bg-red-50 flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 ml-64 p-8 bg-slate-50">
  <div className="w-full max-w-none">
    {children}
  </div>
</main>

      </div>
    </div>
  );
}
