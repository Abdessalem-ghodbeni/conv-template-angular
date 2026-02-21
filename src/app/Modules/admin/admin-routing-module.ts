import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutAdmin } from './layout-admin/layout-admin';
import { ListeUser } from './Views/liste-user/liste-user';

const routes: Routes = [
  {
    path: '',
    component: LayoutAdmin,
    children: [{ path: 'liste-user', component: ListeUser }],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
