import { Metadata } from "next";
import Link from "next/link";
import { Users, LayoutDashboard, Settings, LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard - Millennium",
  description: "Manage club applications and settings.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#020817] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#050f24] border-r border-white/5 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
              <img src="/logo.png" alt="RCCM Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold tracking-tight">Admin Portal</span>
          </Link>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-4">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-millennium-accent/10 text-millennium-accent transition-colors">
            <Users size={18} />
            <span className="text-sm font-medium">Applications</span>
          </Link>
          <button disabled className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/50 cursor-not-allowed hover:bg-white/5 transition-colors">
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">Analytics</span>
          </button>
          <button disabled className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/50 cursor-not-allowed hover:bg-white/5 transition-colors">
            <Settings size={18} />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors w-full">
            <LogOut size={18} />
            <span className="text-sm font-medium">Exit Dashboard</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header Mobile */}
        <header className="h-16 border-b border-white/5 bg-[#050f24] flex items-center px-6 justify-between md:hidden">
          <div className="font-bold text-white">Admin Portal</div>
          <Link href="/" className="text-white/70">Exit</Link>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#020817] text-white">
          {children}
        </div>
      </main>
    </div>
  );
}
