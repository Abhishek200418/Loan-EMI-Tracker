import { Component } from '@angular/core';
import { Loans } from '../../model/loans';
import { LoansService } from '../../Service/loans';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-loans-by-id',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './get-loans-by-id.html',
  styleUrl: './get-loans-by-id.css',
})
export class GetLoansById {

  constructor(private service: LoansService) {}

  loanId!: number;
  loan?: Loans;

  searchLoans() {
    this.service.GetLoansById(this.loanId).subscribe((data) => {
      this.loan = data;
    });
  }
}