import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { Todo } from './todo';
import { TaskService } from '../service/task.service';

describe('Todo', () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        Todo,                    // Your standalone component
        HttpClientTestingModule, // Mocks HttpClient for TaskService
        FormsModule,             // For ngModel usage inside Todo
        RouterTestingModule      // Router-related directives (routerLink, etc.)
      ],
      providers: [
        TaskService              // Provide TaskService if needed
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Add more tests as needed...
});