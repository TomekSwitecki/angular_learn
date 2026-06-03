import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  tasks = [{ title: "Learn angular", completed: false }, { title: "Cook dinner", completed: true }]


  newTask = '';

  toggleTask(task: any) {
    task.completed = !task.completed;
    console.log(task.completed);
  }

  addTask() {
    if (!this.newTask.trim()) {
      return;
    }


    this.tasks.push({
      title: this.newTask,
      completed: false
    });

    this.newTask = '';
  }

  removeTask(taskToDelete: any) {
    this.tasks = this.tasks.filter(task => task != taskToDelete)
  }

}


//(click)     =   onClick
//(change)    =   onChange