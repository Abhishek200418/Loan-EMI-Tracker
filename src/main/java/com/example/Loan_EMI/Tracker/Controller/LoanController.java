package com.example.Loan_EMI.Tracker.Controller;

import com.example.Loan_EMI.Tracker.Model.Loan;
import com.example.Loan_EMI.Tracker.Service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5173/")
public class LoanController {
    @Autowired
    private LoanService service;
    @PostMapping("loans")
    public Loan addLoan(@RequestBody Loan loan){
       return service.AddLoans(loan);
    }
    @GetMapping("loans")
    public List<Loan> getLoan(){
        return service.GetLoans();
    }
    @PutMapping("loans/{id}")
    public Loan UpdateLoan(@PathVariable int id,@RequestBody Loan loan){
        return service.UpdateLoans(id,loan);
    }
    @DeleteMapping("loans/{id}")
    public void deleteLoans(@PathVariable int id){
        service.deleteById(id);
    }
    @GetMapping("loans/{id}")
    public Loan getLoansById(@PathVariable int id){
        return service.getLoansById(id);
    }
}
