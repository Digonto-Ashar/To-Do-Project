import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TaskService } from '../service/task.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Todo {
  tasks$ = this.taskService.tasks$; // ✅ Directly use observable
  taskTitle = '';
  editing = false;
  editTaskId?: number;

  constructor(private taskService: TaskService) {
    this.taskService.fetchTasks().subscribe(); // Load tasks initially
  }

  addOrUpdateTask() {
    if (!this.taskTitle.trim()) return;

    const taskData = {
      title: this.taskTitle.trim(),
      completed: false,
      ...(this.editing && this.editTaskId !== undefined && { id: this.editTaskId })
    };

    const taskAction$ = this.editing
      ? this.taskService.updateTask(taskData)
      : this.taskService.addTask(taskData);

    taskAction$.subscribe(() => this.resetForm());
  }

  editTask(task: any) {
    this.taskTitle = task.title;
    this.editing = true;
    this.editTaskId = task.id;
  }

  deleteTask(id?: number) {
    if (id !== undefined) {
      this.taskService.deleteTask(id).subscribe();
    }
  }

  resetForm() {
    this.taskTitle = '';
    this.editing = false;
    this.editTaskId = undefined;
  }
}
