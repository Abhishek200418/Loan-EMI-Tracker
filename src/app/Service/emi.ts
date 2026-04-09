import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Emi } from '../model/emi';

@Injectable({
  providedIn: 'root',
})
export class EmiService {
  private Emi_Api_Url="http://localhost:8080/emi";
  constructor(private http:HttpClient){}
  AddEmiDetails(emi:Emi):Observable<Emi>{
    return this.http.post<Emi>(`${this.Emi_Api_Url}`,emi);
  }
  getAllEmiByID(id:number):Observable<Emi>{
    return this.http.get<Emi>(`${this.Emi_Api_Url}/${id}`)
  }
}
