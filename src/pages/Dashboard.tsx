import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiGet } from '../lib/api';
import { formatCurrency, getEndOfMonth, getStartOfMonth, toIntlLocale } from '@/shared';
import type { ExpenseSummary } from '@/shared';
import { useAuth } from '../contexts/AuthContext';

export function DashboardPage() {
  const { t } = useTranslation();
  const { locale, profile } = useAuth();
  const [summary, setSummary] = useState<ExpenseSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const intlLocale = useMemo(() => toIntlLocale(locale), [locale]);
  const currency = profile?.currency ?? 'USD';

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const start = getStartOfMonth().toISOString();
        const end = getEndOfMonth().toISOString();
        const response = await apiGet<ExpenseSummary>(`/expenses/summary?startDate=${start}&endDate=${end}`);
        setSummary(response);
      } catch (err) {
        console.error('Failed to load dashboard summary:', err);
      } finally {
        setLoading(false);
      }
    };

    void loadSummary();
  }, [locale]);

  if (loading) return <div className="loading">{t('dashboard.loading')}</div>;

  return (
    <div className="dashboard">
      <h1>{t('dashboard.title')}</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{t('dashboard.totalSpent')}</h3>
          <p className="stat-value">{formatCurrency(summary?.totalAmount ?? 0, currency, intlLocale)}</p>
        </div>
        <div className="stat-card">
          <h3>{t('dashboard.transactions')}</h3>
          <p className="stat-value">{summary?.expenseCount ?? 0}</p>
        </div>
        <div className="stat-card">
          <h3>{t('dashboard.categories')}</h3>
          <p className="stat-value">{summary?.byCategory.length ?? 0}</p>
        </div>
      </div>

      {summary && summary.byCategory.length > 0 && (
        <div className="category-breakdown">
          <h2>{t('dashboard.spendingByCategory')}</h2>
          <div className="category-list">
            {summary.byCategory.map((category) => (
              <div key={category.categoryId} className="category-item">
                <div className="category-info">
                  <span className="category-name">{category.categoryName}</span>
                  <span className="category-amount">{formatCurrency(category.total, currency, intlLocale)}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
                <span className="category-percent">{category.percentage.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
