package com.bank.banking_api.service;

import java.math.BigDecimal;
import java.util.List;

import com.bank.banking_api.model.Account;

public interface AccountService {
    Account openAccount(Long customerId, String accountId, BigDecimal initialDeposit);
    Account getAccountByNumber(String accountNumber);
    List<Account> getAccountsByCustomerId(Long customerId);
    Account closeAccount(String accountNumber);
}
