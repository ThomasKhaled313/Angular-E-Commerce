import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Carts {
  constructor(private http:HttpClient){}

  createNewCart(model:any){
    return this.http.post(environment.apiUrl + 'carts',model);
  }
}
