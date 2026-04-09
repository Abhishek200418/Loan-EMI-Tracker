package com.example.Loan_EMI.Tracker.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
public class Loan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String borrowerName;
    private double loanAmount;
    private double interestRate;
    private int tenureMonths;
    private double emiAmount;
    private LocalDate startDate;
    private String status;
    @OneToMany(mappedBy = "loan")
    @JsonIgnore
    private List<EMI> emi;
}
