import { Page } from '../App';
import {
  LayoutDashboard,
  Key,
  ShieldCheck,
  Users,
  CreditCard,
  ScrollText,
  Code2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield
} from 'lucide-react';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const menuItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'api-keys', label: 'API Keys', icon: <Key size={20} /> },
  { id: 'verification', label: 'Verification', icon: <ShieldCheck size={20} /> },
  { id: 'users', label: 'Users', icon: <Users size={20} /> },
  { id: 'licenses', label: 'Licenses', icon: <CreditCard size={20} /> },
  { id: 'logs', label: 'Activity Logs', icon: <ScrollText size={20} /> },
  { id: 'php-code', label: 'PHP Backend Code', icon: <Code2 size={20} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
];

export default function Sidebar({ currentPage, setCurrentPage, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}
    <aside className={`fixed left-0 top-0 h-full bg-panel/90 backdrop-blur-xl border-r border-white/10 transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-16'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 shadow-[0_0_18px_rgba(59,130,246,0.5)]">
          <Shield size={18} className="text-white" />
        </div>
        {isOpen && (
          <div className="overflow-hidden">
            <h1 className="font-display text-lg font-bold text-white whitespace-nowrap">API Verify</h1>
            <p className="text-xs text-slate-400">PHP & MySQL</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-4 px-2 space-y-1">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`sidebar-link ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage(item.id);
              if (window.innerWidth < 768) setIsOpen(false);
            }}
            title={!isOpen ? item.label : undefined}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {isOpen && <span className="whitespace-nowrap">{item.label}</span>}
          </div>
        ))}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        className="absolute bottom-4 right-3 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </aside>
    </>
  );
}
