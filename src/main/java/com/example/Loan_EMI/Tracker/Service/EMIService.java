package com.example.Loan_EMI.Tracker.Service;

import com.example.Loan_EMI.Tracker.Model.EMI;
import com.example.Loan_EMI.Tracker.Respository.EmiRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EMIService {
    @Autowired
    private EmiRepo repo;

    public EMI Addemi(EMI emi){
        return  repo.save(emi);
    }
    public EMI getEmiById(int loanId){
        return repo.findById(loanId).orElse(null);
    }
}
