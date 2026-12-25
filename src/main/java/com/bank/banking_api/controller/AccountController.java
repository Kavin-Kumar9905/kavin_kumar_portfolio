package com.bank.banking_api.controller;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bank.banking_api.model.Account;
import com.bank.banking_api.service.AccountService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="*")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @PostMapping("/accounts")
    public ResponseEntity<Account> openAccount(@RequestBody Map<String, Object> request) {
        Long customerId = Long.valueOf(request.get("customerId").toString());
        String accountType = request.get("accountType").toString();
        BigDecimal initialDeposit = new BigDecimal(request.get("initialDeposit").toString());

        Account account = accountService.openAccount(customerId, accountType, initialDeposit);
        return new ResponseEntity<>(account, HttpStatus.CREATED);
    }

    @GetMapping("/accounts/{accountNumber}")
    public Account getAccount(@PathVariable String accountNumber) {
        return accountService.getAccountByNumber(accountNumber);
    }

    @GetMapping("/customers/{id}/accounts")
    public List<Account> getAccountByCustomer(@PathVariable Long id) {
        return accountService.getAccountsByCustomerId(id);
    }

    @PatchMapping("/accounts/{accountNumber}/close")
    public Account closeAccount(@PathVariable String accountNumber) {
        return accountService.closeAccount(accountNumber);
    }
}
