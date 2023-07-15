import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { ShoppingList } from "../models/ShoppingList";

@Injectable()
export class ShoppingListService{

    private shoppingLists: Array<ShoppingList> = [];
    private shoppingListsObs = new BehaviorSubject<Array<ShoppingList>>([]);
    public addShoppingList(item: ShoppingList): void {
        this.shoppingLists.push(item);
        this.shoppingListsObs.next(this.shoppingLists);
    }

    public delete(shoppingList: ShoppingList): void {
        this.shoppingLists = this.shoppingLists.filter(e => e !== shoppingList);
        this.shoppingListsObs.next(this.shoppingLists);
    }

    public getShoppingLists(): Observable<Array<ShoppingList>> {
        return this.shoppingListsObs.asObservable();
    }
}
