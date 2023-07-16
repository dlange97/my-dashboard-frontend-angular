import { Component } from '@angular/core';
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AddShoppingListModalComponent } from "../add-shopping-list-modal/add-shopping-list-modal.component";

@Component({
  selector: 'app-add-shopping-list',
  templateUrl: './add-shopping-list.component.html',
  styleUrls: ['./add-shopping-list.component.css']
})
export class AddShoppingListComponent {
  constructor(private modalService: NgbModal) {}

  public open() {
    this.modalService.open(AddShoppingListModalComponent, { centered: true, size: 'xl' });
  }
}
