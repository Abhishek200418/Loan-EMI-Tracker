export interface Emi {
    id?: number;
    paymentDate: string;
    amountPaid: number;
    remainingBalance: number;
    loan: {
        id: number;
    };
}