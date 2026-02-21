import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { LayoutAdmin } from './layout-admin/layout-admin';
import { ListeUser } from './Views/liste-user/liste-user';

@NgModule({
  declarations: [],
  imports: [CommonModule, AdminRoutingModule],
})
export class AdminModule {}
