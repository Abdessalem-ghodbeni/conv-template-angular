import { Routes } from '@angular/router';
import { Home } from './Home/home/home';
import { Signin } from './Home/signin/signin';
import { Signup } from './Home/signup/signup';
import { NotFoundPage } from './Home/not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    component: Home,
  },
  {
    path: 'signin',
    component: Signin,
  },
  {
    path: 'signup',
    component: Signup,
  },

  {
    path: 'admin',
    loadChildren: () => import('./Modules/admin/admin-module').then((m) => m.AdminModule),
    // canActivate: [authGuard],
    // data: { roles: ['ADMIN'] },
  },

  {
    path: '**',
    component: NotFoundPage,
  },
];
