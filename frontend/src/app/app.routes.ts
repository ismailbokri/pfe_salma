import { Routes } from '@angular/router';

import { HomeComponent } from './private/home/home.component';
import { SidebarComponent } from './private/shared/sidebar/sidebar.component';
import { TopbarComponent } from './private/shared/topbar/topbar.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';

import { AddUserComponent } from './private/user/add-user/add-user/add-user.component';
import { UpdateUserComponent } from './private/user/update-user/update-user/update-user.component';
import { UserDetailsComponent } from './private/user/user-details/user-details/user-details.component';
import { UsersListComponent } from './private/user/users-list/users-list/users-list.component';
import { ManageKbComponent } from './private/manage-kb/manage-kb.component';
import { ChatbotComponent } from './private/chatbot/chatbot.component';

import { AdminDashboardComponent } from './private/admin-dashboard/admin-dashboard.component';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'admin-dashboard',
        pathMatch: 'full'
      },
      {
        path: 'admin-dashboard',
        component: AdminDashboardComponent
      },
      {
        path: 'users-list',
        component: UsersListComponent
      },
      {
        path: 'add-user',
        component: AddUserComponent
      },
      {
        path: 'update-user/:id',
        component: UpdateUserComponent
      },
      {
        path: 'user-details/:id',
        component: UserDetailsComponent
      },
      { path: 'manage-kb',
         component: ManageKbComponent },
      { path: 'chatbot',
         component: ChatbotComponent }

    ]
  }
];
