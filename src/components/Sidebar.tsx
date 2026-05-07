import {
  LayoutDashboard,
  BookText,
  BellRing,
  CheckSquare,
  ClipboardList,
  ShoppingCart,
  TrendingUp,
  Users,
  Wrench,
  BarChart2,
  Settings,
  Coffee,
} from 'lucide-react';
import type { Page } from '../types';

interface NavItem {
  id: Page;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patron-notlari', label: 'Patron Notları', icon: BookText },
  { id: 'akilli-uyarilar', label: 'Akıllı Uyarılar', icon: BellRing },
  { id: 'gorev-takibi', label: 'Görev Takibi', icon: CheckSquare },
  { id: 'gunluk-operasyon', label: 'Günlük Operasyon', icon: ClipboardList },
  { id: 'satin-alma', label: 'Satın Alma Kararları', icon: ShoppingCart },
  { id: 'finans', label: 'Finans Özeti', icon: TrendingUp },
  { id: 'personel', label: 'Personel', icon: Users },
  { id: 'bakim-ariza', label: 'Bakım & Arıza', icon: Wrench },
  { id: 'raporlar', label: 'Raporlar', icon: BarChart2 },
  { id: 'ayarlar', label: 'Ayarlar', icon: Settings },
];

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  alertCount: number;
  taskCount: number;
  noteCount: number;
}

export default function Sidebar({ currentPage, onNavigate, alertCount, taskCount, noteCount }: SidebarProps) {
  const badges: Partial<Record<Page, number>> = {
    'akilli-uyarilar': alertCount,
    'gorev-takibi': taskCount,
    'patron-notlari': noteCount,
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-espresso-950 border-r border-espresso-800 flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-espresso-800">
        <div className="w-8 h-8 bg-caramel-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Coffee size={16} className="text-espresso-950" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-cream-100 leading-tight">NOCCA</p>
          <p className="text-xs text-espresso-400 leading-tight truncate">Bahçelievler</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="section-title px-2 mb-3">Yönetim</p>
        {navItems.slice(0, 4).map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={currentPage === item.id}
            badge={badges[item.id]}
            onClick={() => onNavigate(item.id)}
          />
        ))}

        <p className="section-title px-2 mt-5 mb-3">Operasyon</p>
        {navItems.slice(4, 9).map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={currentPage === item.id}
            badge={badges[item.id]}
            onClick={() => onNavigate(item.id)}
          />
        ))}

        <p className="section-title px-2 mt-5 mb-3">Sistem</p>
        {navItems.slice(9).map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={currentPage === item.id}
            badge={badges[item.id]}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-espresso-800">
        <p className="text-xs text-espresso-500">v1.0 · İlk Sürüm</p>
      </div>
    </aside>
  );
}

interface NavButtonProps {
  item: NavItem;
  isActive: boolean;
  badge?: number;
  onClick: () => void;
}

function NavButton({ item, isActive, badge, onClick }: NavButtonProps) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 mb-0.5 text-left ${
        isActive
          ? 'bg-caramel-500/15 text-caramel-300 border border-caramel-500/30'
          : 'text-espresso-300 hover:text-cream-100 hover:bg-espresso-800'
      }`}
    >
      <Icon size={16} className={isActive ? 'text-caramel-400' : 'text-espresso-500'} />
      <span className="flex-1 truncate">{item.label}</span>
      {badge !== undefined && badge > 0 && (
        <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
          isActive ? 'bg-caramel-500/30 text-caramel-300' : 'bg-espresso-700 text-espresso-300'
        }`}>
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );
}
