import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiDelete, apiGet, apiPost } from '../lib/api';
import { formatCurrency, formatDate, toIntlLocale } from '@/shared';
import type { Category, CreateExpenseDto, Expense } from '@/shared';
import { useAuth } from '../contexts/AuthContext';

interface ExpenseWithCategory extends Expense {
  category?: Category;
}

interface PaginatedResponse {
  data: ExpenseWithCategory[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export function ExpensesPage() {
  const { t } = useTranslation();
  const { locale, profile } = useAuth();
  const [expenses, setExpenses] = useState<ExpenseWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const intlLocale = useMemo(() => toIntlLocale(locale), [locale]);
  const currency = profile?.currency ?? 'USD';

  const loadData = async () => {
    try {
      const [expenseResponse, categoriesResponse] = await Promise.all([
        apiGet<PaginatedResponse>('/expenses'),
        apiGet<Category[]>('/categories'),
      ]);
      setExpenses(expenseResponse.data);
      setCategories(categoriesResponse);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('expenses.loadFailed');
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, [locale]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const dto: CreateExpenseDto = {
      amount: parseFloat(amount),
      description,
      categoryId,
      date,
    };

    try {
      await apiPost('/expenses', dto);
      setShowForm(false);
      setAmount('');
      setDescription('');
      setCategoryId('');
      setDate(new Date().toISOString().split('T')[0]);
      await loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('expenses.createFailed');
      window.alert(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t('expenses.deleteConfirm'))) return;

    try {
      await apiDelete(`/expenses/${id}`);
      await loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('expenses.deleteFailed');
      window.alert(message);
    }
  };

  if (loading) return <div className="loading">{t('expenses.loading')}</div>;

  return (
    <div className="expenses-page">
      <div className="page-header">
        <h1>{t('expenses.title')}</h1>
        <button
          type="button"
          onClick={() => setShowForm((value) => !value)}
          className="btn-primary"
        >
          {showForm ? t('expenses.cancelAdd') : t('expenses.addExpense')}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="expense-form">
          <div className="form-row">
            <div className="form-group">
              <label>{t('expenses.amount')}</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('expenses.date')}</label>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>{t('expenses.description')}</label>
            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>{t('expenses.category')}</label>
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              required
            >
              <option value="">{t('expenses.selectCategory')}</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.icon} {category.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary">{t('expenses.saveExpense')}</button>
        </form>
      )}

      <div className="expenses-list">
        {expenses.length === 0 ? (
          <p className="empty-state">{t('expenses.empty')}</p>
        ) : (
          expenses.map((expense) => (
            <div key={expense.id} className="expense-item">
              <div className="expense-info">
                <span className="expense-category">{expense.category?.icon} {expense.category?.name}</span>
                <span className="expense-description">{expense.description}</span>
                <span className="expense-date">{formatDate(new Date(expense.date), 'short', intlLocale)}</span>
              </div>
              <div className="expense-actions">
                <span className="expense-amount">{formatCurrency(expense.amount, currency, intlLocale)}</span>
                <button
                  type="button"
                  onClick={() => {
                    void handleDelete(expense.id);
                  }}
                  className="btn-delete"
                >
                  {t('common.delete')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
