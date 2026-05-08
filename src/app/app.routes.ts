import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { LessonsListComponent } from './components/lessons-list/lessons-list.component';
import { LessonDetailsComponent } from './components/lesson-details/lesson-details.component';
import { RegistrationListComponent } from './components/registration-list/registration-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'lessons', component: LessonsListComponent },
  { path: 'lesson-details/:id', component: LessonDetailsComponent },
  { path: 'registrations', component: RegistrationListComponent }
];
