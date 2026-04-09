import { Emi } from "./emi";

export interface Loans {
    id?: number;
    borrowerName: string;
    loanAmount: number;
    interestRate: number;
    tenureMonths: number;
    emiAmount: number;
    startDate: string;
    status: string;
    
}