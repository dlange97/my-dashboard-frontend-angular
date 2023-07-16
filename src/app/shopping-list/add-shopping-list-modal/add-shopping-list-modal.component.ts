import { Component } from '@angular/core';
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { ShoppingListService } from "../services/shopping-list.service";
import { ShoppingList } from "../models/ShoppingList";
import { FormGroup, FormArray, FormBuilder, Validators, FormControl} from '@angular/forms'
import { ShoppingListItem } from "../models/ShoppingListItem";

@Component({
  selector: 'app-add-shopping-list-modal',
  templateUrl: './add-shopping-list-modal.component.html',
  styleUrls: ['./add-shopping-list-modal.component.css']
})
export class AddShoppingListModalComponent {

  public listForm: FormGroup;
  public itemCount: number = 0;

  constructor(
      public activeModal: NgbActiveModal,
      private shoppingListService: ShoppingListService,
      private formBuilder: FormBuilder
  ) {
    this.listForm = this.formBuilder.group({
      listName: ['', Validators.required],
      shoppingListItems: this.formBuilder.array([
      ]),
    });
  }

  public getShoppingListItems() : FormArray {
    return this.listForm.get("shoppingListItems") as FormArray
  }

  public newShoppingListItem(): FormGroup {
    return this.formBuilder.group(new ShoppingListItem())
  }

  public addShoppingListItem() {
    this.getShoppingListItems().push(this.newShoppingListItem());
    this.itemCount = (this.getShoppingListItems()?.value).length;
  }

  public removeShoppingListItem(i:number) {
    this.getShoppingListItems().removeAt(i);
    this.itemCount = (this.listForm.get("shoppingListItems")?.value).length;
  }

  public addItem() {
    let listItemArray = this.listForm.get("shoppingListItems")?.value;

    let itemList: ShoppingList = ({
      name: this.listForm.get("listName")?.value,
      itemCount: listItemArray.length,
      createdAt: new Date().toISOString()
    });

    this.shoppingListService.addShoppingList(itemList);
    this.activeModal.close();
  }
}
