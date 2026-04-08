import { Routes } from '@angular/router';

export const customersRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./customers-list/customers-list.component').then(m => m.CustomersListComponent),
  },
  {
    path: ':id',
    loadComponent: () => import('./customer-details/customer-details.component').then(m => m.CustomerDetailsComponent),
  },
  {
    path: ':id/accounts/:accountId',
    loadChildren: () => import('./account-views/account-views.routes').then(m => m.accountViewsRoutes),
  },
];
