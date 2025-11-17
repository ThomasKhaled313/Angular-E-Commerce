import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root' // makes it available everywhere
})
export class Products {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}products`);
  }

  getAllCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}products/categories`);
  }

  getProductsByCategory(keyword:string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}products/category/${keyword}`);
  }

  getProductsByID(id:any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}products/${id}`);
  }

 
}
