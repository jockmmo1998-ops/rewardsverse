import type { LucideIcon } from 'lucide-react';
import { Activity, CircleHelp, House, LogOut, Settings, ShieldCheck, Trophy, UserRound, Users, WalletCards, X, Zap } from 'lucide-react';
import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { BrandMark } from '@/components/shared/RewardUI';

 type NavItem = { label: string; path: string; icon: LucideIcon; meta?: string };

const primaryItems: NavItem[] = [
  { label: 'Overview', path: '/home', icon: House },
  { label: 'Earn rewards', path: '/offerwalls', icon: Zap, meta: 'LIVE' },
  { label: 'Activity', path: '/history', icon: Activity },
  { label: 'Wallet', path: '/wallet', icon: WalletCards },
];

const exploreItems: NavItem[] = [
  { label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
  { label: 'Referrals', path: '/referrals', icon: Users },
  { label: 'Achievements', path: '/achievements', icon: Trophy },
];

export function AppSidebar({ open, onClose }: { open?: boolean; onClose?: () => void }) {
  const location = useLocation();
  const { user, profile, logout } = useAuth();
  const [isDesktop, setIsDesktop] = React.useState(false);
  const isVisible = isDesktop || Boolean(open);

  React.useEffect(() => {
    const media = window.matchMedia('(min-width: 1121px)');
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  const isActive = (path: string) => path === '/home'
    ? location.pathname === '/' || location.pathname === '/home' || location.pathname === '/dashboard'
    : location.pathname === path || location.pathname.startsWith(`${path}/`);

  const handleLogout = async () => {
    await logout();
    window.location.href = '/home';
  };

  const renderItem = ({ label, path, icon: Icon, meta }: NavItem) => (
    <Link
      key={path}
      to={path}
      onClick={onClose}
      aria-current={isActive(path) ? 'page' : undefined}
      className={cn('workspace-nav-item focus-ring', isActive(path) && 'is-active')}
    >
      <span className="workspace-nav-icon"><Icon aria-hidden="true" /></span>
      <span className="workspace-nav-label">{label}</span>
      {meta && <span className="workspace-nav-meta">{meta}</span>}
    </Link>
  );

  return (
    <>
      {open && !isDesktop && <button aria-label="Close navigation" onClick={onClose} className="workspace-sidebar-backdrop" />}
      <aside
        id="workspace-sidebar"
        aria-label="Workspace navigation"
        aria-hidden={!isVisible ? true : undefined}
        inert={!isVisible ? true : undefined}
        className={cn('workspace-sidebar', isVisible && 'is-visible')}
      >
        <div className="workspace-sidebar-head">
          <Link to="/home" onClick={onClose} className="workspace-brand focus-ring" aria-label="RewardsVerse home">
            <BrandMark compact />
          </Link>
          <button type="button" onClick={onClose} className="workspace-sidebar-close focus-ring" aria-label="Close navigation"><X aria-hidden="true" /></button>
        </div>

        <div className="workspace-sidebar-scroll">
          <div className="workspace-balance-card">
            <span className="workspace-balance-label">Available balance</span>
            <strong>${Number(profile?.balance || 0).toFixed(2)}</strong>
            <Link to="/withdraw" onClick={onClose} className="workspace-balance-link">Withdraw funds <WalletCards aria-hidden="true" /></Link>
          </div>

          <nav className="workspace-nav-group" aria-label="Workspace">
            <p className="workspace-nav-heading">Workspace</p>
            {primaryItems.map(renderItem)}
          </nav>

          <nav className="workspace-nav-group" aria-label="Explore">
            <p className="workspace-nav-heading">Explore</p>
            {exploreItems.map(renderItem)}
          </nav>

          <nav className="workspace-nav-group" aria-label="Account">
            <p className="workspace-nav-heading">Account</p>
            {renderItem({ label: 'Profile', path: '/profile', icon: UserRound })}
            {renderItem({ label: 'Settings', path: '/settings', icon: Settings })}
            {renderItem({ label: 'Support', path: '/support', icon: CircleHelp })}
            {profile?.is_admin && renderItem({ label: 'Admin console', path: '/admin', icon: ShieldCheck })}
          </nav>
        </div>

        <div className="workspace-sidebar-foot">
          {user && <button type="button" onClick={() => void handleLogout()} className="workspace-logout focus-ring"><LogOut aria-hidden="true" /> Log out</button>}
          <span className="workspace-build-label">REWARDSVERSE / MEMBER OS</span>
        </div>
      </aside>
    </>
  );
}
