import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductType } from '../../models/product';

@Component({
  selector: 'app-product',
  imports: [FormsModule, RouterModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() data?:ProductType;
  @Output() item = new EventEmitter();
  addButton:boolean = false;
  amount:number = 0;

  constructor(){
  }

  addItem(){
    this.item.emit({item:this.data,quantity:this.amount});
  }

}
