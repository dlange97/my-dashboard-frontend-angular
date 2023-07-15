import { Component, OnInit, Renderer2 } from '@angular/core';
import { ShoppingItemService } from "../services/shopping-item.service";
import { ShoppingListItem } from "../models/ShoppingListItem";

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.css']
})
export class ItemListComponent implements OnInit {

  public isDisabled: boolean = false;
  public shoppingListItem: Array<ShoppingListItem> = [];
  constructor(private renderer: Renderer2, private shoppingItemService: ShoppingItemService) {
    this.shoppingItemService.getShoppingItemList().subscribe((shoppingListItem: Array<ShoppingListItem>) =>{
      this.shoppingListItem = shoppingListItem;
    })
  }

  ngOnInit(): void {
  }

  public deleteItem(shoppingListItem: ShoppingListItem) {
    this.shoppingItemService.delete(shoppingListItem);
  }

  public markDone(event: any) {
    const handler = event.target.closest('li');
    const hasClass = handler.classList.contains('disable-item');
    if (hasClass) {
      this.renderer.removeClass(handler, 'disable-item');
    } else {
      this.renderer.addClass(handler, 'disable-item');
    }

    this.isDisabled = true;
  }
}
