import { Component, signal, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Task, TaskComponent } from './task/task';
import { CdkDragDrop, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskDialog } from './task-dialog/task-dialog';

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
    MatDialogModule,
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

  constructor(
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}
  newTask(): void {
    const dialogRef = this.dialog.open(TaskDialog, {
      width: '270px',
      data: {
        task: {},
      },
    });

    dialogRef.afterClosed().subscribe((result: TaskDialogResult | undefined) => {
      console.log('Dialog closed with result:', result);
      if (!result || !result.task.title?.trim()) {
        console.warn('Task title is required. Task not created.');
        return;
      }
      result.task.id = crypto.randomUUID();
      this.todo.push(result.task);
      this.cdr.detectChanges();
    });
  }

  editTask(list: 'done' | 'todo' | 'inProgress', task: Task): void {
    console.log('Editing task', task);
    const dialogRef = this.dialog.open(TaskDialog, {
      width: '270px',
      data: {
        task: { ...task },
        enableDelete: true,
      },
    });

    dialogRef.afterClosed().subscribe((result: TaskDialogResult | undefined) => {
      if (!result) {
        return;
      }
      const dataList = this[list];
      const taskIndex = dataList.indexOf(task);
      if (result.delete) {
        dataList.splice(taskIndex, 1);
      } else {
        dataList[taskIndex] = result.task;
      }
      this.cdr.detectChanges();
    });
  }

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

export interface TaskDialogResult {
  task: Task;
  delete?: boolean;
}
