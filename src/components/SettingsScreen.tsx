import {useState, type FormEvent} from 'react';
import {ArrowRight, Check, Minus, Plus} from 'lucide-react';
import type {UserHydrationRecord} from '../types';

interface SettingsScreenProps {
  user: UserHydrationRecord;
  onSaveSettings: (dailyGoal: number, cupSizeMl: number) => void;
  onBackToDashboard: () => void;
}

const GOAL_PRESETS = [6, 8, 10, 12];
const CUP_SIZE_PRESETS = [150, 200, 250, 300, 350, 500];

export function SettingsScreen({
  user,
  onSaveSettings,
  onBackToDashboard,
}: SettingsScreenProps) {
  const [goal, setGoal] = useState(user.daily_goal);
  const [cupSize, setCupSize] = useState(user.cup_size_ml);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleGoalChange = (nextGoal: number) => {
    const clamped = Math.max(1, Math.min(30, nextGoal));
    setGoal(clamped);
    setSavedNotice(false);
  };

  const handleCupSizeChange = (nextSize: number) => {
    const clamped = Math.max(50, Math.min(1000, nextSize));
    setCupSize(clamped);
    setSavedNotice(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSaveSettings(goal, cupSize);
    setSavedNotice(true);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10 md:pb-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            إعدادات الهدف
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            حدّد عدد الأكواب المستهدف يوميًا وحجم الكوب المناسب لك.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>العودة</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8"
      >
        <section aria-labelledby="daily-goal-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="daily-goal-heading" className="font-display text-lg font-bold text-slate-900">
              الهدف اليومي
            </h2>
            <span className="font-display text-xl font-bold text-sky-700 tabular-nums">
              {goal} أكواب
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleGoalChange(goal - 1)}
              disabled={goal <= 1}
              aria-label="تقليل الهدف اليومي بمقدار كوب واحد"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Minus className="h-5 w-5" aria-hidden="true" />
            </button>

            <input
              type="number"
              min={1}
              max={30}
              aria-label="الهدف اليومي بالأكواب"
              value={goal}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed)) {
                  handleGoalChange(parsed);
                }
              }}
              className="min-h-[44px] w-24 rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-center font-display text-lg font-bold text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/15"
            />

            <button
              type="button"
              onClick={() => handleGoalChange(goal + 1)}
              disabled={goal >= 30}
              aria-label="زيادة الهدف اليومي بمقدار كوب واحد"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {GOAL_PRESETS.map((preset) => {
              const isSelected = goal === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleGoalChange(preset)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isSelected
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset} أكواب
                </button>
              );
            })}
          </div>
        </section>

        <div className="border-t border-slate-100" />

        <section aria-labelledby="cup-size-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="cup-size-heading" className="font-display text-lg font-bold text-slate-900">
              حجم الكوب بالملليلتر
            </h2>
            <span className="font-display text-lg font-semibold text-slate-700 tabular-nums">
              {cupSize} مل
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {CUP_SIZE_PRESETS.map((size) => {
              const isSelected = cupSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleCupSizeChange(size)}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isSelected
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {size} مل
                </button>
              );
            })}
          </div>
        </section>

        <div className="border-t border-slate-100 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
            <span>إجمالي الكمية المستهدفة يوميًا</span>
            <span className="font-display text-base font-bold text-slate-900 tabular-nums">
              {goal * cupSize} مل ({goal} أكواب × {cupSize} مل)
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>حفظ الإعدادات</span>
            </button>
          </div>

          {savedNotice && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700"
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>تم حفظ الهدف اليومي وحجم الكوب بنجاح.</span>
            </p>
          )}
        </div>
      </form>
    </main>
  );
}
