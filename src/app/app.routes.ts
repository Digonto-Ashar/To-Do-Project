import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Todo } from './todo/todo';
import { TaskDetail } from './todo/task-detail/task-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./home/home').then(m => m.Home),
  },
  {
    path: 'todo',
    loadComponent: () => import('./todo/todo').then(m => m.Todo),
  },
  {
    path: 'todo/:id',
    loadComponent: () => import('./todo/task-detail/task-detail').then(m => m.TaskDetail),
  },
];
