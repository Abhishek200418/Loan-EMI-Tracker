import { Routes } from '@angular/router';
import { AddLoan } from './Components/add-loan/add-loan';
import { GetLoans } from './Components/get-loans/get-loans';
import { AddEmi } from './Components/add-emi/add-emi';
import { GetLoansById } from './Components/get-loans-by-id/get-loans-by-id';
import { GetEmiById } from './Components/get-emi-by-id/get-emi-by-id';

export const routes: Routes = [
    { path: "", component: GetLoans },
    { path: "addloans", component: AddLoan },
    { path: "addemi", component: AddEmi },
    { path: "getLoans", component: GetLoansById },
    { path: "getemi", component: GetEmiById }
];