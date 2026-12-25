package com.bank.banking_api.service;

import java.math.BigDecimal;
import java.util.List;

import com.bank.banking_api.model.Transaction;

public interface TransactionService {
    Transaction deposit(String accountNumber, BigDecimal amount);
    Transaction withdraw(String accountNumber, BigDecimal amount);
    List<Transaction> transfer(String fromAccount, String toAccount, BigDecimal amount);
    List<Transaction> getTransactionHistory(String accountNumber);
}
