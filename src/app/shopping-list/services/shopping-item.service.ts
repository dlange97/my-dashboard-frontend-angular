import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { ShoppingListItem } from "../models/ShoppingListItem";

@Injectable()
export class ShoppingItemService{

    private shoppingItemList: Array<ShoppingListItem> = [];
    private shoppingItemListObs = new BehaviorSubject<Array<ShoppingListItem>>([]);
    public addShoppingItem(item: ShoppingListItem): void {
        this.shoppingItemList.push(item);
        this.shoppingItemListObs.next(this.shoppingItemList);
    }

    public delete(shoppingList: ShoppingListItem): void {
        this.shoppingItemList = this.shoppingItemList.filter(e => e !== shoppingList);
        this.shoppingItemListObs.next(this.shoppingItemList);
    }

    public getShoppingItemList(): Observable<Array<ShoppingListItem>> {
        return this.shoppingItemListObs.asObservable();
    }
}
