import { Component } from '@angular/core';
import { Emi } from '../../model/emi';
import { EmiService } from '../../Service/emi';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-emi',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-emi.html',
  styleUrl: './add-emi.css',
})
export class AddEmi {

  constructor(private service: EmiService) {}

  EmiForm = new FormGroup({
    paymentDate: new FormControl('', Validators.required),
    amountPaid: new FormControl('', Validators.required),
    remainingBalance: new FormControl('', Validators.required),
    loanId: new FormControl('', Validators.required)
  });

  saveEmi() {

    if (this.EmiForm.invalid) {
      alert("Please fill all fields");
      return;
    }

    const newEmi: Emi = {
      paymentDate: this.EmiForm.value.paymentDate ?? '',
      amountPaid: Number(this.EmiForm.value.amountPaid),
      remainingBalance: Number(this.EmiForm.value.remainingBalance),
      loan: {
        id: Number(this.EmiForm.value.loanId)
      }
    };

    this.service.AddEmiDetails(newEmi).subscribe(() => {
      alert("EMI Added");
      this.EmiForm.reset();
    });
  }
}