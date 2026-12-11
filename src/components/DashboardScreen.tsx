import {useState} from 'react';
import {Check, Minus, Plus, RotateCcw, SlidersHorizontal} from 'lucide-react';
import type {UserHydrationRecord} from '../types';

interface DashboardScreenProps {
  user: UserHydrationRecord;
  onAddCup: () => void;
  onDecrementCup: () => void;
  onResetDay: () => void;
  onOpenSettings: () => void;
}

function formatArabicDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('ar-SA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function DashboardScreen({
  user,
  onAddCup,
  onDecrementCup,
  onResetDay,
  onOpenSettings,
}: DashboardScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const safeGoal = Math.max(1, user.daily_goal);
  const rawPercentage = (user.cups_count / safeGoal) * 100;
  const clampedFill = Math.min(100, Math.max(0, rawPercentage));
  const formattedPercentage = Number.isInteger(rawPercentage)
    ? rawPercentage.toFixed(0)
    : rawPercentage.toFixed(1);

  const totalMl = user.cups_count * user.cup_size_ml;
  const goalMl = safeGoal * user.cup_size_ml;
  const remainingCups = Math.max(0, safeGoal - user.cups_count);
  const goalReached = user.cups_count >= safeGoal;

  const visibleCupSlots = Math.min(safeGoal, 16);

  const handleConfirmReset = () => {
    onResetDay();
    setConfirmReset(false);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10 md:pb-12">
      <section aria-labelledby="dashboard-greeting" className="mb-8">
        <h1 id="dashboard-greeting" className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          مرحبًا بك، {user.name}!
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-500">
          <span>{formatArabicDate(user.record_date)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">حجم الكوب {user.cup_size_ml} مل</span>
          <span aria-hidden="true">·</span>
          <span dir="ltr" className="text-slate-500">
            {user.email}
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <section
          aria-label="التقدم اليومي لشرب الماء"
          className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">أكواب الماء اليوم</p>
                <div className="mt-2 flex items-baseline gap-2 font-display tabular-nums">
                  <span className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                    {user.cups_count}
                  </span>
                  <span className="text-2xl font-semibold text-slate-400">/ {safeGoal}</span>
                </div>
                <p className="mt-2 text-base font-medium text-sky-700 tabular-nums">
                  {formattedPercentage}% من الهدف اليومي
                </p>

                {goalReached && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>تم تحقيق الهدف اليومي</span>
                  </p>
                )}
              </div>

              <div className="shrink-0" aria-hidden="true">
                <svg
                  viewBox="0 0 120 148"
                  className="h-36 w-28 sm:h-40 sm:w-32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="water-cup-clip">
                      <path d="M18 14 H102 L93 132 C92.4 136.5 88.6 140 84 140 H36 C31.4 140 27.6 136.5 27 132 L18 14 Z" />
                    </clipPath>
                    <linearGradient id="water-fill-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M18 14 H102 L93 132 C92.4 136.5 88.6 140 84 140 H36 C31.4 140 27.6 136.5 27 132 L18 14 Z"
                    fill="#f1f5f9"
                  />

                  <g clipPath="url(#water-cup-clip)">
                    <rect
                      x="12"
                      y={140 - (clampedFill / 100) * 126}
                      width="96"
                      height={(clampedFill / 100) * 126 + 6}
                      fill="url(#water-fill-grad)"
                      style={{transition: 'y 320ms cubic-bezier(0.16, 1, 0.3, 1), height 320ms cubic-bezier(0.16, 1, 0.3, 1)'}}
                    />
                  </g>

                  <path
                    d="M18 14 H102 L93 132 C92.4 136.5 88.6 140 84 140 H36 C31.4 140 27.6 136.5 27 132 L18 14 Z"
                    stroke="#cbd5e1"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>شريط التقدم</span>
                <span className="tabular-nums">{formattedPercentage}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={Math.round(clampedFill)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="نسبة إنجاز شرب الماء اليومي"
                className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className={`h-full rounded-full transition-transform duration-300 ease-out origin-right ${
                    goalReached ? 'bg-emerald-600' : 'bg-sky-600'
                  }`}
                  style={{width: `${clampedFill}%`}}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onAddCup}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>إضافة كوب ماء</span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onDecrementCup}
                disabled={user.cups_count === 0}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
                <span>إنقاص كوب</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  disabled={user.cups_count === 0}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>إعادة ضبط العداد ليوم جديد</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                  >
                    تأكيد إعادة الضبط
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <aside
          aria-label="ملخص اليوم"
          className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">ملخص اليوم</h2>

            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-slate-500">إجمالي الماء المسجل</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">{totalMl} مل</dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-slate-500">الهدف اليومي</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {safeGoal} أكواب ({goalMl} مل)
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-slate-500">المتبقي للهدف</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {remainingCups === 0 ? 'مكتمل' : `${remainingCups} أكواب`}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-slate-500">تاريخ التسجيل</dt>
                <dd dir="ltr" className="font-mono text-xs font-medium text-slate-700 tabular-nums">
                  {user.record_date}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <p className="text-xs font-medium text-slate-500">تمثيل الأكواب اليومية</p>
              <div className="mt-3 grid grid-cols-8 gap-2" aria-hidden="true">
                {Array.from({length: visibleCupSlots}).map((_, idx) => {
                  const filled = idx < user.cups_count;
                  return (
                    <div
                      key={idx}
                      className={`h-8 rounded-lg border transition-colors ${
                        filled
                          ? 'border-sky-600 bg-sky-600'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    />
                  );
                })}
              </div>
              {safeGoal > 16 && (
                <p className="mt-2 text-xs text-slate-500 tabular-nums">
                  يعرض أول 16 كوبًا من أصل {safeGoal} كوبًا.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onOpenSettings}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <SlidersHorizontal className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <span>تغيير الهدف اليومي</span>
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
