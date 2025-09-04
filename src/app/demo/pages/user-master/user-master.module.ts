import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserMasterRoutingModule } from './user-master-routing.module';
import { UserMasterComponent } from './user-master/user-master.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddUserComponent } from './user-master/add-user/add-user.component';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [UserMasterComponent, AddUserComponent],
  imports: [
    CommonModule,
    UserMasterRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    NgxPaginationModule,
    MatSelectModule,
    MatDialogModule
  ],
  entryComponents: [AddUserComponent]
})
export class UserMasterModule { }
