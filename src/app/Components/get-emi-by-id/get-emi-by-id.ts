import { Component } from '@angular/core';
import { Emi } from '../../model/emi';
import { EmiService } from '../../Service/emi';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-emi-by-id',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './get-emi-by-id.html',
  styleUrl: './get-emi-by-id.css',
})
export class GetEmiById {

  constructor(private service: EmiService) {}

  emiId!: number;
  emi?: Emi;

  searchEmi() {
    this.service.getAllEmiByID(this.emiId).subscribe((data) => {
      this.emi = data;
    });
  }
}