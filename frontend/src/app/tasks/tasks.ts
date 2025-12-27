import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent implements OnInit {

  tasks: any[] = [];
  isLoading = false;

  title = '';
  priority = 'medium';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit() {
    this.fetchTasks();
  }

  // GET tasks
  fetchTasks() {
    this.isLoading = true;

    this.taskService.getTasks().subscribe({
      next: (res) => {
        this.tasks = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load tasks', err);
        this.isLoading = false;
      }
    });
  }

  // ADD task
  addTask() {
    if (!this.title.trim()) return;

    this.taskService.addTask({
      title: this.title,
      priority: this.priority
    }).subscribe({
      next: (newTask) => {
        this.tasks.unshift(newTask); // instant UI update
        this.title = '';
        this.priority = 'medium';
      },
      error: (err) => {
        console.error('Failed to add task', err);
      }
    });
  }

  // MARK DONE
  markAsDone(taskId: string) {
    this.taskService.updateTask(taskId, { status: 'done' })
      .subscribe({
        next: () => {
          const task = this.tasks.find(t => t._id === taskId);
          if (task) task.status = 'done';
        },
        error: (err) => {
          console.error('Failed to update task', err);
        }
      });
  }

  // DELETE task
  deleteTask(taskId: string) {
    if (!confirm('Delete this task?')) return;

    this.taskService.deleteTask(taskId)
      .subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t._id !== taskId);
        },
        error: (err) => {
          console.error('Failed to delete task', err);
        }
      });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
