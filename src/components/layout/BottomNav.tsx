import React from 'react';
import { Home, ReceiptText, Plus, Users, User } from 'lucide-react';

export type TabType = 'home' | 'expenses' | 'add' | 'groups' | 'profile';

interface BottomNavProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenAddModal: () => void;
}

const TABS: Array<{
  id: TabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'expenses', label: 'Gastos', icon: ReceiptText },
  { id: 'groups', label: 'Grupos', icon: Users },
  { id: 'profile', label: 'Perfil', icon: User },
];

export function BottomNav({ activeTab, onSelectTab, onOpenAddModal }: BottomNavProps) {
  const renderTab = ({ id, label, icon: Icon }: (typeof TABS)[number]) => {
    const isActive = activeTab === id;
    return (
      <button
        key={id}
        id={`nav-tab-${id}`}
        type="button"
        onClick={() => onSelectTab(id)}
        aria-current={isActive ? 'page' : undefined}
        aria-label={label}
        className="flex flex-col items-center justify-center flex-1 min-h-[44px] py-1 transition-transform active:scale-95"
        style={{
          color: isActive ? 'var(--fm-primary)' : 'var(--fm-text-muted)',
          fontWeight: isActive ? 600 : 500,
          transitionDuration: 'var(--fm-transition)',
        }}
      >
        <Icon className={`w-5 h-5 transition-colors ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] mt-1 tracking-tight">{label}</span>
      </button>
    );
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--fm-surface) 88%, transparent)',
        borderColor: 'var(--fm-border)',
        paddingBottom: 'env(safe-area-inset-bottom, 12px)',
      }}
    >
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around">
        {renderTab(TABS[0])}
        {renderTab(TABS[1])}

        {/* Boton central Agregar Gasto */}
        <div className="flex-1 flex items-center justify-center">
          <button
            id="nav-tab-add"
            type="button"
            onClick={onOpenAddModal}
            aria-label="Anadir gasto"
            title="Anadir gasto"
            className="w-12 h-12 -mt-4 rounded-full flex items-center justify-center transition-transform active:scale-90"
            style={{
              backgroundColor: 'var(--fm-primary)',
              color: '#FFFFFF',
              boxShadow: 'var(--fm-shadow-md)',
              transitionDuration: 'var(--fm-transition)',
            }}
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        {renderTab(TABS[2])}
        {renderTab(TABS[3])}
      </div>
    </nav>
  );
}
