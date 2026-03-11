import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-task',
  imports: [MatCardModule],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class TaskComponent {
  @Input() task: Task | null = null;
  @Output() edit = new EventEmitter<Task>();
}

export interface Task {
  id?: string;
  title: string;
  description: string;
}
