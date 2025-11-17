import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../service/products';
import { Spinner } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-product-details',
  imports: [Spinner],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  id!:any;
  data:any = {};
  loading:boolean = false;

  constructor(private route:ActivatedRoute, private service:Products){
    this.id = this.route.snapshot.paramMap.get("id");
    console.log(this.id);
  }

  ngOnInit(): void {
    this.getProductByID();
  }

  getProductByID(){
    this.loading = true;
    this.service.getProductsByID(this.id).subscribe((res)=>{
      this.loading = false;
      this.data = res;
      console.log(res);
    });
  }
}
