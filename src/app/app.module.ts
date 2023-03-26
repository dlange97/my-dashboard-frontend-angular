import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { TodoTaskComponent } from './todo-list/todo-task/todo-task.component';
import { DoneTaskComponent } from './todo-list/done-task/done-task.component';
import { TaskService } from './todo-list/services/tasks.service';
import { ListComponent } from './shopping-list/list/list.component';
import { AddTaskComponent } from './todo-list/add-task/add-task.component';
import { TaskBoardComponent } from './todo-list/task-board/task-board.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    AddTaskComponent,
    TodoTaskComponent,
    DoneTaskComponent,
    ListComponent,
    TaskBoardComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [TaskService],
  bootstrap: [AppComponent]
})
export class AppModule { }
