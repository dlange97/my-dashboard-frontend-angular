import {Component} from '@angular/core';
import {ShoppingList} from "../models/ShoppingList";
import {ShoppingListService} from "../services/shopping-list.service";

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {

  public shoppingLists: Array<ShoppingList> = [];
  constructor(private shoppingListService: ShoppingListService) {
    this.shoppingListService.getShoppingLists().subscribe((shoppingLists: Array<ShoppingList>) =>{
      this.shoppingLists = shoppingLists;
    })
  }
}
