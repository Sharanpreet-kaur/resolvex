import React from "react";
import { LayoutDashboard, Ticket, PlusCircle, LogOut, Bell, User } from "lucide-react";

export default function DashboardLayout({ children, title }) {
  const menuItems = [
    { icon: <LayoutDashboard size={19} />, label: "Dashboard", active: true },
    { icon: <Ticket size={19} />, label: "Issues", active: false },
    { icon: <PlusCircle size={19} />, label: "Create Issue", active: false },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar - Fixed & Scalable */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-30">
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-100">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">ResolveX</span>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all relative group ${
                item.active 
                ? "bg-blue-50 text-blue-600" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {/* Active Indicator - Thin blue bar on the left */}
              {item.active && <div className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full" />}
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-red-500 transition-all">
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <h1 className="text-sm font-bold text-slate-800 uppercase tracking-widest">{title || "Console"}</h1>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Bell size={20} />
            </button>
            
            {/* Professional Profile Avatar */}
            <div className="h-px w-6 bg-slate-200 rotate-90 mx-1" /> {/* Subtle Divider */}
            <button className="flex items-center gap-3 pl-2 group">
              <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs group-hover:border-blue-400 transition-all">
                JD
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}