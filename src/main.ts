import { Component, importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ Add these
  template: `
    <h1>My To-Do List</h1>

    <input [(ngModel)]="newTask" placeholder="Enter a task" />
    <button (click)="addTask()">Add</button>

    <ul>
      <li *ngFor="let task of tasks; let i = index">
        {{ task }} 
        <button (click)="removeTask(i)">Remove</button>
      </li>
    </ul>
  `
})
export class App {
  tasks: string[] = [];
  newTask: string = '';

  addTask() {
    if(this.newTask.trim() !== '') {
      this.tasks.push(this.newTask);
      this.newTask = '';
    }
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}

bootstrapApplication(App); // ✅ No need for importProvidersFrom if using imports in the component