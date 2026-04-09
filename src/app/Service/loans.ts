import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Loans } from '../model/loans';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoansService {
  private Loans_Api_url="http://localhost:8080/loans";
  constructor(private http:HttpClient){}
  GetAllLoans():Observable<Loans[]>{
    return this.http.get<Loans[]>(`${this.Loans_Api_url}`)
  }
  AddLoans(loans:Loans):Observable<Loans>{
    return this.http.post<Loans>(`${this.Loans_Api_url}`,loans)
  }
  updateLoans(id:number,loans:Loans):Observable<Loans>{
    return this.http.put<Loans>(`${this.Loans_Api_url}/${id}`,loans)
  }
  DeleteById(id:number):Observable<void>{
    return this.http.delete<void>(`${this.Loans_Api_url}/${id}`)
  }
  GetLoansById(id:number):Observable<Loans>{
    return this.http.get<Loans>(`${this.Loans_Api_url}/${id}`)
  }
}
