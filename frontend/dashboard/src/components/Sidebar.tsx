'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Stethoscope,
  Users,
  CalendarDays,
  MessageSquare,
  Award,
  Megaphone,
  MessageCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  ClipboardList,
  Target,
} from 'lucide-react';

interface SidebarProps {
  readonly collapsed: boolean;
  readonly setCollapsed: (v: boolean) => void;
}

const menuItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Sedes', href: '/sedes', icon: Building2 },
  { label: 'Servicios', href: '/servicios', icon: Stethoscope },
  { label: 'Especialistas', href: '/especialistas', icon: Users },
  { label: 'Campanas', href: '/campanas', icon: Megaphone },
  { label: 'Leads', href: '/leads', icon: Target },
  { label: 'Testimonios', href: '/testimonios', icon: MessageSquare },
  { label: 'Convenios', href: '/convenios', icon: Award },
  { label: 'FAQ Chatbot', href: '/faq', icon: MessageCircle },
  { label: 'SEO', href: '/seo', icon: Settings },
  { label: 'Slides', href: '/slides', icon: LayoutDashboard },
];

const unificadoItems = [
  { label: 'Incidencias', href: '/incidencias', icon: AlertTriangle },
  { label: 'Encuestas', href: '/encuestas', icon: ClipboardList },
  { label: 'Agendamiento', href: '/agendamientos', icon: CalendarDays },
];

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        {!collapsed && (
          <span className="text-lg font-bold text-primary-600 dark:text-primary-400 truncate">
            Dental Imagen
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="p-2 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
        {!collapsed && (
          <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">CMS</p>
        )}
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.href)
                ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}

        {!collapsed && (
          <p className="px-3 py-2 mt-4 text-xs font-semibold text-gray-400 uppercase">Clinica (Unificado)</p>
        )}
        {collapsed && <div className="my-2 border-t border-gray-200 dark:border-gray-800" />}
        {unificadoItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.href)
                ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
