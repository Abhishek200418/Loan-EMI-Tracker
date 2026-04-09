package com.example.Loan_EMI.Tracker.Controller;

import com.example.Loan_EMI.Tracker.Model.EMI;
import com.example.Loan_EMI.Tracker.Service.EMIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("http://localhost:4200/")
public class EMIController {
    @Autowired
    private EMIService service;
    @PostMapping("emi")
    public EMI AddEmi(@RequestBody EMI emi){
        return service.Addemi(emi);
    }
    @GetMapping("emi/{id}")
    public EMI getEmiById(@PathVariable int id){
        return service.getEmiById(id);
    }


}
