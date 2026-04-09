package com.example.Loan_EMI.Tracker.Service;

import com.example.Loan_EMI.Tracker.Model.Loan;
import com.example.Loan_EMI.Tracker.Respository.LoanRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LoanService {
    @Autowired
    private LoanRepo repo;

    public Loan AddLoans(Loan loan){
        return repo.save(loan);
    }
    public List<Loan> GetLoans(){
        return repo.findAll();
    }
    public Loan UpdateLoans(int id,Loan updateLoan){
        Loan loan=repo.findById(id).orElse(null);
        if(loan!=null){
            loan.setLoanAmount(updateLoan.getLoanAmount());
            loan.setStatus(updateLoan.getStatus());
            loan.setBorrowerName(updateLoan.getBorrowerName());
            loan.setInterestRate(updateLoan.getInterestRate());
            loan.setTenureMonths(updateLoan.getTenureMonths());
            loan.setStartDate(updateLoan.getStartDate());
            loan.setEmiAmount(updateLoan.getEmiAmount());
            return repo.save(loan);
        }
        return null;
    }

    public Loan getLoansById(int id){
        return repo.findById(id).orElse(null);
    }

    public void deleteById(int id){
        repo.deleteById(id);
    }
}
