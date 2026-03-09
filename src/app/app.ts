import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { Task, TaskComponent } from './task/task';
import { CdkDragDrop, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskDialog } from './task-dialog/task-dialog';
import { TaskDialogResult } from './task-dialog/task-dialog';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    TaskComponent,
    DragDropModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('kanbanify');

  todo: Task[] = [
    {
      id: '1',
      title: 'Buy Milk',
      description: 'Description for Task 1',
    },
    {
      id: '2',
      title: 'Create a Kanban App',
      description: 'Description for Task 2',
    },
  ];
  inProgress: Task[] = [];
  done: Task[] = [];

  constructor(public dialog: MatDialog) {}
  newTask(): void {
    const dialogRef = this.dialog.open(TaskDialog, {
      width: '270px',
      data: {
        task: {},
      },
    });

    dialogRef.afterClosed().subscribe((result: TaskDialogResult | undefined) => {
      if (!result) {
        return;
      }
      this.todo.push(result.task);
    });
  }

  editTask(list: string, task: Task): void {}

  drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      return;
    }
    if (!event.container.data || !event.previousContainer.data) {
      return;
    }
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex,
    );
  }
}
