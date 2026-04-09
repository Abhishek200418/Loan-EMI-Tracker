import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Loans } from '../../model/loans';
import { LoansService } from '../../Service/loans';

@Component({
  selector: 'app-add-loan',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-loan.html',
  styleUrl: './add-loan.css',
})
export class AddLoan implements OnInit {

  constructor(private service: LoansService) {}

  editId: number | null = null;

  LoanForm = new FormGroup({
    borrowerName: new FormControl('', Validators.required),
    loanAmount: new FormControl('', Validators.required),
    interestRate: new FormControl('', Validators.required),
    tenureMonths: new FormControl('', Validators.required),
    emiAmount: new FormControl('', Validators.required),
    startDate: new FormControl('', Validators.required),
    status: new FormControl('', Validators.required),
  });

  ngOnInit(): void {
    const data = history.state.Loan;

    if (data) {
      this.editId = data.id;

      this.LoanForm.patchValue({
        borrowerName: data.borrowerName,
        loanAmount: data.loanAmount,
        interestRate: data.interestRate,
        tenureMonths: data.tenureMonths,
        emiAmount: data.emiAmount,
        startDate: data.startDate,
        status: data.status
      });
    }
  }

  saveLoan() {

    const newLoan: Loans = {
      borrowerName: this.LoanForm.value.borrowerName ?? '',
      loanAmount: Number(this.LoanForm.value.loanAmount),
      interestRate: Number(this.LoanForm.value.interestRate),
      tenureMonths: Number(this.LoanForm.value.tenureMonths),
      emiAmount: Number(this.LoanForm.value.emiAmount),
      startDate: this.LoanForm.value.startDate ?? '',
      status: this.LoanForm.value.status ?? ''
    };

    if (this.editId != null) {
      this.service.updateLoans(this.editId, newLoan).subscribe(() => {
        console.log("Updated successfully");
      });
    } else {
      this.service.AddLoans(newLoan).subscribe(() => {
        console.log("Added successfully");
      });
    }
  }
}