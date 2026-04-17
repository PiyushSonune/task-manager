import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './task.html',
  styleUrls: ['./task.css']
})
export class TaskComponent {
  newTask: string = '';
  tasks: Task[] = [];

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({ title: this.newTask, completed: false });
      this.newTask = '';
    }
  }
  isDark = true;

toggleTheme() {
  this.isDark = !this.isDark;
}

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }
  filter: string = 'all';

get filteredTasks() {
  if (this.filter === 'completed') {
    return this.tasks.filter(t => t.completed);
  } else if (this.filter === 'pending') {
    return this.tasks.filter(t => !t.completed);
  }
  return this.tasks;
}

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
