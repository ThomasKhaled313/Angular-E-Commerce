import { Routes } from '@angular/router';
import { AllProducts } from './products/components/all-products/all-products';
import { ProductDetails } from './products/components/product-details/product-details';
import { Cart } from './carts/components/cart/cart';

export const routes: Routes = [
    {path:'products', component: AllProducts},
    {path:'details/:id',component:ProductDetails},
    {path:'cart',component:Cart},
    {path:'**', redirectTo:"pr oducts", pathMatch:"full"}
];
