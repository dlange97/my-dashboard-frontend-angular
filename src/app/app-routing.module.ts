import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { TaskBoardComponent } from './todo-list/task-board/task-board.component';
import { ListComponent } from './shopping-list/list/list.component';

const routes: Routes = [
  { path: 'todo-list', component: TaskBoardComponent },
  { path: 'shopping-list', component: ListComponent }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forRoot(routes, { useHash: true })
  ],
  exports: [RouterModule]
})

export class AppRoutingModule { }
