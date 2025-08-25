import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./images/pages/dashboard/dashboard.component'),
    children: [
      {
        path: 'trending',
        loadComponent: () =>
          import('./images/pages/trending/trending.component'),
      },
      {
        path: 'search',
        loadComponent: () => import('./images/pages/search/search.component'),
      },
      {
        path: 'history/:query',
        loadComponent: () => import('./images/pages/history/history.component'),
      },
      {
        path: '**',
        redirectTo: 'trending',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
