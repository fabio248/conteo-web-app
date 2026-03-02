import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { user, loading } = useAuth();

  if (loading) return <div>{t('common.loading')}</div>;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
