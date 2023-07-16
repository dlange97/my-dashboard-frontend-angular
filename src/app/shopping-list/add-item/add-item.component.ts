import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddItemModalComponent } from "../add-item-modal/add-item-modal.component";

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.css']
})
export class AddItemComponent {

  constructor(private modalService: NgbModal) {}

  public open() {
    this.modalService.open(AddItemModalComponent, { centered: true });
  }
}
