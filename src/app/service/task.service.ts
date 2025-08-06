import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

export interface Task {
  id?: number;
  title: string;
  completed: boolean;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  constructor(private http: HttpClient) {}

  fetchTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}?_limit=5`).pipe(
      tap(tasks => this.tasksSubject.next(tasks))
    );
  }

  addTask(task: Task): Observable<Task[]> {
    return this.http.post<Task>(this.apiUrl, task).pipe(
      tap(newTask => {
        const updated = [...this.tasksSubject.value, newTask];
        this.tasksSubject.next(updated);
      }),
      switchMap(() => this.tasks$)
    );
  }

  updateTask(task: Task): Observable<Task[]> {
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task).pipe(
      tap(updatedTask => {
        const updatedTasks = this.tasksSubject.value.map(t =>
          t.id === updatedTask.id ? updatedTask : t
        );
        this.tasksSubject.next(updatedTasks);
      }),
      switchMap(() => this.tasks$)
    );
  }

  deleteTask(id: number): Observable<Task[]> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const updated = this.tasksSubject.value.filter(t => t.id !== id);
        this.tasksSubject.next(updated);
      }),
      switchMap(() => this.tasks$)
    );
  }

  getTaskById(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(
      map(tasks => tasks.find(t => t.id === id))
    );
  }

  // Optional: force refresh from server
  refreshTasks(): void {
    this.fetchTasks().subscribe();
  }
}
