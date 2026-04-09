package com.example.Loan_EMI.Tracker.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
@Entity
@Getter
@Setter
public class EMI {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private LocalDate paymentDate;
    private double amountPaid;
    private double remainingBalance;
    @ManyToOne
    @JoinColumn(name = "loan_id")
    private Loan loan;
}
