package com.bank.banking_api.controller;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bank.banking_api.model.Transaction;
import com.bank.banking_api.service.TransactionService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="*")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/accounts/{accountNumber}/deposit")
    public Transaction deposit(@PathVariable String accountNumber, @RequestBody Map<String, Object> request) {
        BigDecimal amount = new BigDecimal(request.get("amount").toString());
        return transactionService.deposit(accountNumber, amount);
    }

    @PostMapping("/accounts/{accountNumber}/withdraw")
    public Transaction withdraw(@PathVariable String accountNumber, @RequestBody Map<String, Object> request) {
        BigDecimal amount = new BigDecimal(request.get("amount").toString());
        return transactionService.withdraw(accountNumber, amount);
    }

    @PostMapping("/transfers")
    public List<Transaction> transfer(@RequestBody Map<String, Object> request) {
        String fromAccount = request.get("fromAccount").toString();
        String toAccount = request.get("toAccount").toString();
        BigDecimal amount = new BigDecimal(request.get("amount").toString());
        return transactionService.transfer(fromAccount, toAccount, amount);
    }

    @GetMapping("/accounts/{accountNumber}/transactions")
    public List<Transaction> getTransactionHistory(@PathVariable String accountNumber) {
        return transactionService.getTransactionHistory(accountNumber);
    }
}
