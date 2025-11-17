import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Carts } from '../../services/carts';

@Component({
  selector: 'app-cart',
  imports: [FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit{
  cartProducts:any[] = [];
  total:any = 0;
  orderPlaced:boolean = false;

  constructor(private service:Carts){}

  ngOnInit(): void {
    this.getCartProducts();
    this.getCartTotal();
  }

  getCartProducts(){
     if('cart' in localStorage){
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!)
     }
  }

  getCartTotal(){
    this.total = 0;
    for(let x in this.cartProducts){
      this.total+= this.cartProducts[x].item.price * this.cartProducts[x].quantity;
    }
  }

  decreaseAmount(i:number){
    this.cartProducts[i].quantity--;
    localStorage.setItem('cart',JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }

  increaseAmount(i:number){
    this.cartProducts[i].quantity++;
    localStorage.setItem('cart',JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }

  detectAmountchange(){
    localStorage.setItem('cart',JSON.stringify(this.cartProducts));
  }

  deleteProduct(i:number){
    this.cartProducts.splice(i,1)
    localStorage.setItem('cart',JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }

  clearShoppingCart(){
    this.cartProducts = [];
    localStorage.setItem('cart',JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }

  addCart(){
    let products = this.cartProducts.map((item)=>{
      return {
        productId: item.item.id,
        quantity: item.quantity
      }
    });
    let model = {
      userID: 5,
      date: new Date(),
      products: products
    }

    this.service.createNewCart(model).subscribe((res)=>{
      this.orderPlaced=true;
      this.clearShoppingCart();
    })
  }

}
