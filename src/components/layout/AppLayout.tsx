import { Link, Outlet } from 'react-router-dom';
import { BarChart3, LayoutDashboard, Briefcase, Users, ChartPie, Shield } from 'lucide-react';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';

export function AppLayout() {
  const { user, logout, isAdmin } = useAuth();
  return <div className="min-h-screen grid grid-cols-[220px_1fr]">
    <aside className="border-r p-3 space-y-2">
      <div className="flex items-center gap-2 p-2"><div className="bg-primary text-white p-1 rounded"><BarChart3 className="h-4 w-4" /></div><div><p className="font-semibold">Tender Manager</p><p className="text-xs text-muted-foreground">Tender Tracking</p></div></div>
      <nav className="space-y-1 text-sm">
        <Link className="sidebar-nav-item" to="/"><LayoutDashboard className="h-4 w-4" />Dashboard</Link>
        <Link className="sidebar-nav-item" to="/opportunities"><Briefcase className="h-4 w-4" />All Tenders</Link>
        <Link className="sidebar-nav-item" to="/tenders">Tenders</Link>
        <Link className="sidebar-nav-item" to="/clients"><Users className="h-4 w-4" />Clients</Link>
        <Link className="sidebar-nav-item" to="/analytics"><ChartPie className="h-4 w-4" />Analytics</Link>
        {isAdmin && <Link className="sidebar-nav-item" to="/admin"><Shield className="h-4 w-4" />Admin</Link>}
      </nav>
      <p className="text-xs text-muted-foreground pt-4">Last sync: {new Date().toLocaleString()}</p>
    </aside>
    <main>
      <header className="sticky top-0 z-10 bg-background/90 backdrop-blur border-b px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /><h1 className="font-semibold">Opportunity Dashboard</h1></div>
        <div className="flex items-center gap-2"><ThemeToggle /><span className="text-sm">{user?.displayName}</span><button className="text-sm underline" onClick={logout}>Logout</button></div>
      </header>
      <div className="p-4"><Outlet /></div>
    </main>
  </div>;
}
