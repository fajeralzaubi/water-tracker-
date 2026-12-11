import {useState, type FormEvent} from 'react';
import {Droplets, ArrowLeft} from 'lucide-react';

interface SignInScreenProps {
  onSignIn: (name: string, email: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/water_glass_hero_1794853039564.jpg';

export function SignInScreen({onSignIn}: SignInScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setErrorMessage('يرجى إدخال اسمك (حرفين على الأقل).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }

    setErrorMessage('');
    onSignIn(trimmedName, trimmedEmail);
  };

  const handleDemoSignIn = () => {
    setErrorMessage('');
    onSignIn('مستخدم تجريبي', 'demo@watertracker.local');
  };

  return (
    <div className="min-h-screen bg-[#f7fafc] px-4 py-8 sm:px-6 lg:flex lg:items-center lg:py-12">
      <div className="mx-auto w-full max-w-5xl">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-slate-200/80 bg-white lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <div className="flex items-center gap-2.5 text-slate-900">
                <Droplets className="h-6 w-6 text-sky-600 shrink-0" aria-hidden="true" />
                <span className="font-display text-lg font-bold tracking-tight">Water Tracker</span>
              </div>

              <h1 className="mt-8 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                تابع شرب الماء يوميًا
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                سجّل أكواب الماء التي تشربها خلال اليوم وتابع تقدمك نحو هدفك اليومي بوضوح وبساطة.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div>
                  <label htmlFor="user-name" className="block text-sm font-medium text-slate-800">
                    الاسم
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    autoComplete="name"
                    placeholder="مثال: سارة أحمد"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 block min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="user-email" className="block text-sm font-medium text-slate-800">
                    البريد الإلكتروني
                  </label>
                  <input
                    id="user-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 block min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-left text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/15"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-sm font-medium text-rose-700">
                    {errorMessage}
                  </p>
                )}

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <span>تسجيل الدخول</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleDemoSignIn}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    الدخول السريع بحساب تجريبي
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-5 text-xs leading-relaxed text-slate-500">
              <span>تُحفظ بيانات كل حساب بشكل مستقل على هذا المتصفح (نسخة أولية محلية بدون ربط سحابي).</span>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-slate-100 lg:col-span-6 lg:min-h-[540px]">
            {!imageFailed ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="كوب زجاجي شفاف مملوء بالماء النقي على سطح حجري هادئ"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-slate-100 to-sky-100 p-8 text-center">
                <Droplets className="h-14 w-14 text-sky-600" aria-hidden="true" />
                <p className="mt-4 font-display text-lg font-semibold text-slate-800">Water Tracker</p>
                <p className="mt-1 text-sm text-slate-500">متابعة يومية بسيطة لشرب الماء</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
