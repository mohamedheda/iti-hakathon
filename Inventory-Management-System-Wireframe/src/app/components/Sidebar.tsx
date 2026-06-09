import React from 'react';
import { NavLink } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { cn } from './ui/utils';
import { 
  LayoutDashboard, 
  Package, 
  ArrowLeftRight, 
  Truck, 
  FileText, 
  Settings, 
  Users 
} from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface SidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const { hasRole } = useAuth();

  const navItems = [
    {
      name: t('nav.dashboard'),
      path: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin', 'stock_keeper'],
    },
    {
      name: t('nav.products'),
      path: '/products',
      icon: Package,
      roles: ['admin', 'stock_keeper'],
    },
    {
      name: t('nav.stock_movements'),
      path: '/stock-movements',
      icon: ArrowLeftRight,
      roles: ['admin', 'stock_keeper'],
    },
    {
      name: t('nav.suppliers'),
      path: '/suppliers',
      icon: Truck,
      roles: ['admin', 'stock_keeper'],
    },
    {
      name: t('nav.reports'),
      path: '/reports',
      icon: FileText,
      roles: ['admin', 'stock_keeper'],
    },
    {
      name: t('nav.users'),
      path: '/users',
      icon: Users,
      roles: ['admin'],
    },
    {
      name: t('nav.settings'),
      path: '/settings',
      icon: Settings,
      roles: ['admin'],
    },
  ];

  const filteredNavItems = navItems.filter(item => 
    item.roles.some(role => hasRole(role as any))
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed top-16 bottom-0 z-40 w-64 border-e bg-white transition-transform duration-300 lg:translate-x-0",
          language === 'ar' ? "end-0" : "start-0",
          isOpen ? "translate-x-0" : (language === 'ar' ? "translate-x-full" : "-translate-x-full")
        )}
      >
        <ScrollArea className="h-full py-4">
          <nav className="space-y-1 px-3">
            {filteredNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </ScrollArea>
      </aside>
    </>
  );
};