package com.example.Loan_EMI.Tracker.Respository;

import com.example.Loan_EMI.Tracker.Model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanRepo extends JpaRepository<Loan,Integer> {

}
