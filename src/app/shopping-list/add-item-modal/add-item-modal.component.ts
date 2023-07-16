import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ShoppingItemService } from "../services/shopping-item.service";
import { ShoppingListItem } from "../models/ShoppingListItem";

@Component({
  selector: 'app-add-item-modal',
  templateUrl: './add-item-modal.component.html',
  styleUrls: ['./add-item-modal.component.css']
})
export class AddItemModalComponent {

  public itemName: string = '';
  public quantity: number = 0;
  public unit: string = '';

  constructor(public activeModal: NgbActiveModal, private shoppingItemService: ShoppingItemService) {}

  public addItem() {
    const item: ShoppingListItem = ({
      name: this.itemName,
      quantity: this.quantity,
      unit: this.unit,
      createdAt: new Date().toDateString()
    });

    this.shoppingItemService.addShoppingItem(item);
    this.activeModal.close();
  }
}
