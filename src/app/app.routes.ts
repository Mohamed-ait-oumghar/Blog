import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { AdminComponent } from './features/admin/admin.component';
import { AccessDeniedComponent } from './features/access-denied/access-denied.component';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [roleGuard],
    data: {
      roles: ['ADMIN']
    }
  },

  {
    path: 'access-denied',
    component: AccessDeniedComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];
/*Angular guards improve navigation and user experience, but they are not a security boundary.
 Spring Boot must still validate tokens and enforce role permissions. */