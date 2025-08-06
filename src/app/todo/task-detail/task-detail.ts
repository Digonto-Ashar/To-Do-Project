import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../service/task.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './task-detail.html',
  styleUrls: ['./task-detail.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDetail implements OnInit {
  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.taskService.getTaskById(id).pipe(take(1)).subscribe(task => {
      this.task = task;
      this.cdr.markForCheck();

      if (!task) {
        this.taskService.fetchTasks().pipe(take(1)).subscribe(tasks => {
          this.task = tasks.find(t => t.id === id);
          this.cdr.markForCheck();
        });
      }
    });
  }

  saveDescription() {
    if (!this.task) return;

    this.taskService.updateTask(this.task).pipe(take(1)).subscribe(() => {
      alert('Description saved: ' + this.task?.description);
      this.cdr.markForCheck();
    });
  }
}
