import { ChangeEvent } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import type { AppLanguage } from '@/shared';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

export function Layout() {
  const { t } = useTranslation();
  const { user, profile, locale, setLocale, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const handleLocaleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    void setLocale(event.target.value as AppLanguage);
  };

  return (
    <div className="app-layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>{t('layout.appName')}</h2>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
              {t('layout.dashboard')}
            </NavLink>
          </li>
          <li>
            <NavLink to="/expenses" className={({ isActive }) => (isActive ? 'active' : '')}>
              {t('layout.expenses')}
            </NavLink>
          </li>
        </ul>
        <div className="sidebar-footer">
          <label className="locale-label" htmlFor="locale-select">{t('common.language')}</label>
          <select
            id="locale-select"
            className="locale-select"
            value={locale}
            onChange={handleLocaleChange}
          >
            <option value="en">{t('common.locale.en')}</option>
            <option value="es">{t('common.locale.es')}</option>
            <option value="pt">{t('common.locale.pt')}</option>
          </select>
          <span>{user?.email}</span>
          {profile && <span>{t('layout.plan')}: {profile.plan}</span>}
          <button type="button" onClick={handleSignOut}>{t('common.signOut')}</button>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
