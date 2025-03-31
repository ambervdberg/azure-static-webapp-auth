import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminPage1Component } from './pages/admin-page1/admin-page1.component';
import { AdminPage2Component } from './pages/admin-page2/admin-page2.component';
import { AdminPage3Component } from './pages/admin-page3/admin-page3.component';
import { FreePageComponent } from './pages/free-page/free-page.component';
import { PremiumPage1Component } from './pages/premium-page1/premium-page1.component';
import { PremiumPage2Component } from './pages/premium-page2/premium-page2.component';
import { BetaPageComponent } from './pages/beta-page/beta-page.component';
import { featureFlagGuard } from './guards/feature-flag.guard';
import { homeToBetaGuard } from './guards/home-to-beta.guard';
import { authGuard } from './guards/auth.guard';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [homeToBetaGuard],
  },
  {
    path: 'admin',
    children: [
      { path: '', redirectTo: 'page1', pathMatch: 'full' },
      { path: 'page1', component: AdminPage1Component },
      { path: 'page2', component: AdminPage2Component },
      { path: 'page3', component: AdminPage3Component },
    ],
  },
  { path: 'free', component: FreePageComponent },
  {
    path: 'premium',
    children: [
      { path: '', redirectTo: 'page1', pathMatch: 'full' },
      { path: 'page1', component: PremiumPage1Component },
      { path: 'page2', component: PremiumPage2Component },
    ],
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: 'beta',
    component: BetaPageComponent,
    canActivate: [featureFlagGuard],
  },
  { path: 'logout', redirectTo: '/.auth/logout' },
  { path: 'login', redirectTo: '/.auth/login/aad?post_login_redirect_uri=/' },
  { path: '**', redirectTo: '/home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
