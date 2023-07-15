import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AddItemComponent } from './shopping-list/add-item/add-item.component';
import { AddItemModalComponent } from './shopping-list/add-item-modal/add-item-modal.component';
import { ShoppingItemService } from "./shopping-list/services/shopping-item.service";
import { ShoppingListService } from "./shopping-list/services/shopping-list.service";
import { ListComponent } from './shopping-list/list/list.component';
import { AddShoppingListComponent } from './shopping-list/add-shopping-list/add-shopping-list.component';
import { AddShoppingListModalComponent } from './shopping-list/add-shopping-list-modal/add-shopping-list-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ItemListComponent } from "./shopping-list/item-list/item-list.component";

@NgModule({
  declarations: [
    AppComponent,
    ItemListComponent,
    AddItemComponent,
    AddItemModalComponent,
    ListComponent,
    AddShoppingListComponent,
    AddShoppingListModalComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    NgbModule,
    ReactiveFormsModule
  ],
  providers: [ShoppingItemService, ShoppingListService],
  bootstrap: [AppComponent]
})
export class AppModule { }
