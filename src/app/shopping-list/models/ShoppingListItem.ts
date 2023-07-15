export interface ShoppingListItem {
    name: string,
    quantity: number,
    unit: string,
    createdAt?: string
}

export class ShoppingListItem implements ShoppingListItem {
    constructor(public name = '', public quantity = 0, public unit = '') {}
}