import { Component, OnInit } from '@angular/core';
import { Loans } from '../../model/loans';
import { LoansService } from '../../Service/loans';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-get-loans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './get-loans.html',
  styleUrl: './get-loans.css',
})
export class GetLoans implements OnInit {

  loans: Loans[] = [];

  constructor(private service: LoansService, private router: Router) {}

  ngOnInit(): void {
    this.getLoans();
  }

  getLoans() {
    this.service.GetAllLoans().subscribe((data) => {
      this.loans = data;
    });
  }

  updateLoan(loan: Loans) {
    this.router.navigate(['/addloans'], { state: { Loan: loan } });
  }

  deleteLoan(id: number) {
    this.service.DeleteById(id).subscribe(() => {
      this.getLoans(); 
    });
  }
}