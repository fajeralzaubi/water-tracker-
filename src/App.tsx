import {useState} from 'react';
import {DashboardScreen} from './components/DashboardScreen';
import {SettingsScreen} from './components/SettingsScreen';
import {SignInScreen} from './components/SignInScreen';
import {TopBar} from './components/TopBar';
import {
  decrementUserCups,
  getActiveUser,
  incrementUserCups,
  resetUserDay,
  signInLocalUser,
  signOutLocalUser,
  updateUserSettings,
} from './storage/hydrationStore';
import type {ScreenView, UserHydrationRecord} from './types';

export default function App() {
  const [user, setUser] = useState<UserHydrationRecord | null>(() => getActiveUser());
  const [activeScreen, setActiveScreen] = useState<ScreenView>('dashboard');

  const handleSignIn = (name: string, email: string) => {
    const signedInUser = signInLocalUser(name, email);
    setUser(signedInUser);
    setActiveScreen('dashboard');
  };

  const handleSignOut = () => {
    signOutLocalUser();
    setUser(null);
    setActiveScreen('dashboard');
  };

  const handleAddCup = () => {
    if (!user) return;
    const updated = incrementUserCups(user.user_id);
    if (updated) {
      setUser(updated);
    }
  };

  const handleDecrementCup = () => {
    if (!user) return;
    const updated = decrementUserCups(user.user_id);
    if (updated) {
      setUser(updated);
    }
  };

  const handleResetDay = () => {
    if (!user) return;
    const updated = resetUserDay(user.user_id);
    if (updated) {
      setUser(updated);
    }
  };

  const handleSaveSettings = (dailyGoal: number, cupSizeMl: number) => {
    if (!user) return;
    const updated = updateUserSettings(user.user_id, dailyGoal, cupSizeMl);
    if (updated) {
      setUser(updated);
    }
  };

  if (!user) {
    return <SignInScreen onSignIn={handleSignIn} />;
  }

  return (
    <div className="min-h-screen bg-[#f7fafc] text-slate-900">
      <TopBar
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        onSignOut={handleSignOut}
      />

      {activeScreen === 'dashboard' ? (
        <DashboardScreen
          user={user}
          onAddCup={handleAddCup}
          onDecrementCup={handleDecrementCup}
          onResetDay={handleResetDay}
          onOpenSettings={() => setActiveScreen('settings')}
        />
      ) : (
        <SettingsScreen
          user={user}
          onSaveSettings={handleSaveSettings}
          onBackToDashboard={() => setActiveScreen('dashboard')}
        />
      )}
    </div>
  );
}
