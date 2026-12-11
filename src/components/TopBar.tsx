import {Droplets, LayoutDashboard, LogOut, SlidersHorizontal} from 'lucide-react';
import type {ScreenView} from '../types';

interface TopBarProps {
  activeScreen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  onSignOut: () => void;
}

export function TopBar({activeScreen, onNavigate, onSignOut}: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded-md"
          >
            <Droplets className="h-5 w-5 text-sky-600 shrink-0" aria-hidden="true" />
            <span>Water Tracker</span>
          </button>

          <nav className="hidden md:flex items-center gap-6" aria-label="التنقل الرئيسي">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`min-h-[44px] px-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                activeScreen === 'dashboard'
                  ? 'border-sky-600 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              لوحة التحكم
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className={`min-h-[44px] px-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                activeScreen === 'settings'
                  ? 'border-sky-600 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              إعدادات الهدف
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden"
        aria-label="تنقل الجوال"
      >
        <div className="grid h-14 grid-cols-2 items-center">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeScreen === 'dashboard' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            <span>لوحة التحكم</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeScreen === 'settings' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>إعدادات الهدف</span>
          </button>
        </div>
      </nav>
    </>
  );
}
