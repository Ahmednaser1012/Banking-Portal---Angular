import { Routes } from '@angular/router';

export const accountViewsRoutes: Routes = [
  {
    path: 'transactions',
    loadComponent: () => import('./transactions/transactions.component').then(m => m.TransactionsComponent),
  },
  {
    path: 'mini-statement',
    loadComponent: () => import('./mini-statement/mini-statement.component').then(m => m.MiniStatementComponent),
  },
  {
    path: 'insights',
    loadComponent: () => import('./monthly-insights/monthly-insights.component').then(m => m.MonthlyInsightsComponent),
  },
];
