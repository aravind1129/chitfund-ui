import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { GroupDetailComponent } from './admin/group-detail/group-detail.component';
import { adminGuard, authGuard } from './core/guards';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'admin', component: DashboardComponent, canActivate: [adminGuard] },
      { path: 'admin/groups/:id', component: GroupDetailComponent, canActivate: [adminGuard] },
      { path: 'me', component: HomeComponent },
      { path: '', redirectTo: 'me', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];