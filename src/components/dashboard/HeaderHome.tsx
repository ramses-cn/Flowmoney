import React, { useState } from 'react';
import { LensType, SmartAlert } from '../../types/flowmoney.ts';
import { Bell, Sliders, Wrench, User, Heart, Users, CheckCheck } from 'lucide-react';
import { RealtimeStatusBadge } from '../common/RealtimeStatusBadge.tsx';

interface HeaderHomeProps {
  currentLens: LensType;
  onSelectLens: (lens: LensType) => void;
  alerts: SmartAlert[];
  unreadAlertsCount: number;
  readAlertIds: Set<string>;
  onAlertClick: (alert: SmartAlert) => void;
  onMarkAllAsRead: () => void;
  onMarkAlertAsRead: (id: string) => void;
  onOpenConfigureWidgets: () => void;
  onOpenTools: () => void;
  realtimeStatus: {
    isRealtimeActive: boolean;
    isPollingFallback: boolean;
    lastEventAt: Date | null;
    onManualRefresh: () => void;
  };
}

const LENSES: Array<{
  id: LensType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'couple', label: 'Pareja', icon: Heart },
  { id: 'group', label: 'Grupos', icon: Users },
];

export function HeaderHome({
  currentLens,
  onSelectLens,
  alerts,
  unreadAlertsCount,
  readAlertIds,
  onAlertClick,
  onMarkAllAsRead,
  onOpenConfigureWidgets,
  onOpenTools,
  realtimeStatus,
}: HeaderHomeProps) {
  const [showAlertMenu, setShowAlertMenu] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-xl border-b transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--fm-surface) 82%, transparent)',
        borderColor: 'var(--fm-border)',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
        {/* Logo & Estado Realtime */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div
              className="w-8 h-8 rounded-xl text-white font-black text-base flex items-center justify-center"
              style={{ backgroundColor: 'var(--fm-primary)', boxShadow: 'var(--fm-shadow-sm)' }}
            >
              F
            </div>
            <span
              className="font-bold text-base tracking-tight hidden sm:inline"
              style={{ color: 'var(--fm-text)' }}
            >
              FlowMoney
            </span>
          </div>
          <div className="hidden xs:block">
            <RealtimeStatusBadge
              isRealtimeActive={realtimeStatus.isRealtimeActive}
              isPollingFallback={realtimeStatus.isPollingFallback}
              lastEventAt={realtimeStatus.lastEventAt}
              onManualRefresh={realtimeStatus.onManualRefresh}
            />
          </div>
        </div>

        {/* Selector de Lente: Personal / Pareja / Grupos */}
        <div
          className="flex items-center p-1 rounded-2xl border"
          style={{
            backgroundColor: 'var(--fm-primary-soft)',
            borderColor: 'var(--fm-border)',
          }}
        >
          {LENSES.map(({ id, label, icon: Icon }) => {
            const isActive = currentLens === id;
            return (
              <button
                key={id}
                id={`header-lens-${id}`}
                type="button"
                onClick={() => onSelectLens(id)}
                aria-pressed={isActive}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  backgroundColor: isActive ? 'var(--fm-surface)' : 'transparent',
                  color: isActive ? 'var(--fm-primary)' : 'var(--fm-text-muted)',
                  boxShadow: isActive ? 'var(--fm-shadow-sm)' : 'none',
                  transitionDuration: 'var(--fm-transition)',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Acciones del Header: Herramientas, Widgets, Notificaciones */}
        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={onOpenTools}
            aria-label="Herramientas y calculadora"
            className="p-2 rounded-xl transition-colors hover:bg-[var(--fm-primary-soft)] hover:text-[var(--fm-text)]"
            style={{ color: 'var(--fm-text-muted)' }}
            title="Herramientas y calculadora"
          >
            <Wrench className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenConfigureWidgets}
            aria-label="Configurar widgets"
            className="p-2 rounded-xl transition-colors hover:bg-[var(--fm-primary-soft)] hover:text-[var(--fm-text)]"
            style={{ color: 'var(--fm-text-muted)' }}
            title="Configurar widgets"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Notificaciones */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAlertMenu(!showAlertMenu)}
              aria-label="Notificaciones"
              aria-expanded={showAlertMenu}
              className="p-2 rounded-xl transition-colors hover:bg-[var(--fm-primary-soft)] hover:text-[var(--fm-text)] relative"
              style={{ color: 'var(--fm-text-muted)' }}
              title="Notificaciones"
            >
              <Bell className="w-4 h-4" />
              {unreadAlertsCount > 0 && (
                <span
                  className="absolute top-1 right-1 w-4 h-4 rounded-full text-white text-[9px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: 'var(--fm-danger)' }}
                >
                  {unreadAlertsCount}
                </span>
              )}
            </button>

            {showAlertMenu && (
              <div
                className="absolute right-0 mt-2 w-80 rounded-2xl border py-2 z-50 animate-fadeIn"
                style={{
                  backgroundColor: 'var(--fm-surface)',
                  borderColor: 'var(--fm-border)',
                  boxShadow: 'var(--fm-shadow-md)',
                }}
              >
                <div
                  className="px-4 py-2 border-b flex items-center justify-between"
                  style={{ borderColor: 'var(--fm-border)' }}
                >
                  <span className="text-xs font-bold" style={{ color: 'var(--fm-text)' }}>
                    Notificaciones y Alertas
                  </span>
                  {unreadAlertsCount > 0 && (
                    <button
                      onClick={onMarkAllAsRead}
                      className="text-[11px] hover:underline flex items-center space-x-1"
                      style={{ color: 'var(--fm-primary)' }}
                    >
                      <CheckCheck className="w-3 h-3" />
                      <span>Leidas</span>
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto">
                  {alerts.length === 0 ? (
                    <div className="py-6 text-center text-xs" style={{ color: 'var(--fm-text-muted)' }}>
                      Sin alertas pendientes
                    </div>
                  ) : (
                    alerts.slice(0, 5).map((a) => (
                      <div
                        key={a.id}
                        onClick={() => {
                          onAlertClick(a);
                          setShowAlertMenu(false);
                        }}
                        className={`p-3 text-xs cursor-pointer border-t first:border-t-0 transition-colors hover:bg-[var(--fm-primary-soft)] ${
                          readAlertIds.has(a.id) ? 'opacity-60' : 'font-medium'
                        }`}
                        style={{ borderColor: 'var(--fm-border)' }}
                      >
                        <div className="font-semibold" style={{ color: 'var(--fm-text)' }}>{a.title}</div>
                        <div className="text-[11px] mt-0.5" style={{ color: 'var(--fm-text-muted)' }}>{a.message}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
