import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { AuthComponent } from './theme/layout/auth/auth.component';

const routes: Routes = [
  // redirect root path to signin page
  {
    path: '',
    redirectTo: 'auth/signin',
    pathMatch: 'full'
  },
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./demo/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'User',
        loadChildren: () =>
          import('./demo/pages/user-master/user-master.module').then(m => m.UserMasterModule)
      },
      // {
      //   path: 'layout',
      //   loadChildren: () =>
      //     import('./demo/pages/layout/layout.module').then(m => m.LayoutModule)
      // },
      // {
      //   path: 'basic',
      //   loadChildren: () =>
      //     import('./demo/ui-elements/ui-basic/ui-basic.module').then(m => m.UiBasicModule)
      // },
      // {
      //   path: 'forms',
      //   loadChildren: () =>
      //     import('./demo/pages/form-elements/form-elements.module').then(m => m.FormElementsModule)
      // },
      // {
      //   path: 'tbl-bootstrap',
      //   loadChildren: () =>
      //     import('./demo/pages/tables/tbl-bootstrap/tbl-bootstrap.module').then(m => m.TblBootstrapModule)
      // },
      // {
      //   path: 'charts',
      //   loadChildren: () =>
      //     import('./demo/pages/core-chart/core-chart.module').then(m => m.CoreChartModule)
      // },
      // {
      //   path: 'maps',
      //   loadChildren: () =>
      //     import('./demo/pages/core-maps/core-maps.module').then(m => m.CoreMapsModule)
      // },
      // {
      //   path: 'sample-page',
      //   loadChildren: () =>
      //     import('./demo/pages/sample-page/sample-page.module').then(m => m.SamplePageModule)
      // }
    ]
  },
  // {
  //   path: '',
  //   component: AdminLayoutComponent,
  //   children: [
  //     {
  //       path: 'auth',
  //       loadChildren: () =>
  //         import('./layouts/admin-layout/admin-layout.module').then(m => m.AdminLayoutModule),
  //     }
  //   ]
  // // }
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () =>
          import('./demo/pages/authentication/authentication.module').then(m => m.AuthenticationModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
