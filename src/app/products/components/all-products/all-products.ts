import { Component, OnInit } from '@angular/core';
import { Products } from '../../service/products';
import { CommonModule } from '@angular/common';
import { Spinner } from '../../../shared/components/spinner/spinner';
import { Select } from '../../../shared/components/select/select';
import { Product } from '../product/product';
import { ProductType } from '../../models/product';

@Component({
  selector: 'app-all-products',
  imports: [CommonModule, Spinner, Select, Product],
  templateUrl: './all-products.html',
  styleUrl: './all-products.css',
})
export class AllProducts implements OnInit{

  products:ProductType[] = [];
  cats:string[] = [];
  loading:boolean = false;
  title:string = 'Categories:';
  cartProducts:any [] = [];
  
  constructor(private prodSer:Products){}

  ngOnInit(): void {
    this.getProducts();
    this.getCategories();
   
  }

  getProducts(){
    this.loading = true;
    this.prodSer.getAllProducts().subscribe((res)=>{
      this.products = res;
      this.loading = false;
    },(err)=>{
      alert(err.message);
      this.loading = false;
    });
  }

  getCategories(){
    this.loading = true;
    this.prodSer.getAllCategories().subscribe((res)=>{
      this.cats = res;
    },(err)=>{
      alert(err.message);
      this.loading = false;
    });
  }

  getSelectedCategory(event:any){
    this.loading = true;
    let val = event.target.value;
    if(val === 'all')
         this.getProducts();
        else{
    this.prodSer.getProductsByCategory(val).subscribe((res)=>{
      this.products = res;
      this.loading = false;
    });
  }
  }

  addToCart(event:any){
    if('cart' in localStorage){
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);
      let alreadyExist = this.cartProducts.find(item => item.item.id == event.item.id);
      if(alreadyExist){
        alert('Product is already added');
      }else{
        this.cartProducts.push(event);
        localStorage.setItem('cart',JSON.stringify(this.cartProducts));
      }
    }else{
      this.cartProducts.push(event);
      localStorage.setItem('cart',JSON.stringify(this.cartProducts));
    }
    
    
  }
}
