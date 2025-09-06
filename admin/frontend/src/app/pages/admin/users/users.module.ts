import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing.module';
import { UsersComponent } from './users.component';
import { DataTableModule } from 'ng-devui/data-table';
import { ButtonModule, AvatarModule } from 'ng-devui';
import { CheckBoxModule } from 'ng-devui/checkbox';
import { I18nModule } from 'ng-devui/i18n';
import { DevUIModule, LayoutModule, PanelModule, PaginationModule } from 'ng-devui';
import { FormsModule } from '@angular/forms';
import { AddUserComponent } from './add-user/add-user.component';

@NgModule({
  declarations: [
    UsersComponent,
    AddUserComponent
  ],
  imports: [
    CommonModule,
    LayoutModule,
    DataTableModule,
    ButtonModule,
    AvatarModule,
    I18nModule,
    CheckBoxModule,
    DevUIModule,
    FormsModule,
    UsersRoutingModule,
    PanelModule,
    PaginationModule
  ]
})
export class UsersModule { }
