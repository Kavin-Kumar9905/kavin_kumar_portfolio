package com.bank.banking_api.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bank.banking_api.exception.AccountClosedException;
import com.bank.banking_api.exception.InsufficientBalanceException;
import com.bank.banking_api.exception.InvalidTransactionException;
import com.bank.banking_api.exception.ResourceNotFoundException;
import com.bank.banking_api.model.Account;
import com.bank.banking_api.model.AccountStatus;
import com.bank.banking_api.model.AccountType;
import com.bank.banking_api.model.Transaction;
import com.bank.banking_api.model.TransactionType;
import com.bank.banking_api.repository.AccountRepository;
import com.bank.banking_api.repository.TransactionRepository;

@Service
public class TransactionServiceImpl implements TransactionService{

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Override
    @Transactional
    public Transaction deposit(String accountNumber, BigDecimal amount) {
        Account account = getActiveAccount(accountNumber);

        if(amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidTransactionException("Deposit amount must be greater than zero.");
        }

        account.setBalance(account.getBalance().add(amount));
        accountRepository.save(account);

        Transaction transaction = new Transaction();
        transaction.setTransactionType(TransactionType.DEPOSIT);
        transaction.setAmount(amount);
        transaction.setBalanceAfter(account.getBalance());
        transaction.setAccount(account);

        return transactionRepository.save(transaction);
    }

    @Override
    @Transactional
    public Transaction withdraw(String accountNumber, BigDecimal amount) {
        Account account = getActiveAccount(accountNumber);

        if(amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidTransactionException("Withdrawal amount must be greater than zero.");
        }

        BigDecimal newBalance = account.getBalance().subtract(amount);
        checkMinimumBalance(account.getAccountType(), newBalance);

        Transaction transaction = new Transaction();
        transaction.setTransactionType(TransactionType.WITHDRAW);
        transaction.setAmount(amount);
        transaction.setBalanceAfter(newBalance);
        transaction.getAccount();

        return transactionRepository.save(transaction);
    }

    @Override
    @Transactional
    public List<Transaction> transfer(String fromAccountNumber, String toAccountNumber, BigDecimal amount) {
        if(fromAccountNumber.equals(toAccountNumber)) {
            throw new InvalidTransactionException("Cannot transfer to the same account");
        }

        Account fromAccount = getActiveAccount(fromAccountNumber);
        Account toAccount = getActiveAccount(toAccountNumber);

        if(amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidTransactionException("Transfer amount must be greater than zero.");
        }

        BigDecimal newFromBalance = fromAccount.getBalance().subtract(amount);
        checkMinimumBalance(fromAccount.getAccountType(), newFromBalance);

        fromAccount.setBalance(newFromBalance);
        accountRepository.save(fromAccount);

        toAccount.setBalance(toAccount.getBalance().add(amount));
        accountRepository.save(toAccount);

        Transaction outTransaction = new Transaction();
        outTransaction.setTransactionType(TransactionType.TRANSFER_OUT);
        outTransaction.setAmount(amount);
        outTransaction.setBalanceAfter(newFromBalance);
        outTransaction.setAccount(fromAccount);
        transactionRepository.save(outTransaction);

        Transaction inTransaction = new Transaction();
        inTransaction.setTransactionType(TransactionType.TRANSFER_IN);
        inTransaction.setAmount(amount);
        inTransaction.setBalanceAfter(toAccount.getBalance());
        inTransaction.setAccount(toAccount);
        transactionRepository.save(inTransaction);

        return List.of(outTransaction, inTransaction);
    }

    @Override
    public List<Transaction> getTransactionHistory(String accountNumber) {
        Account account = getActiveAccount(accountNumber);
        return transactionRepository.findByAccountAccountIdOrderByTimestampDesc(account.getAccountId());
    }

    private Account getActiveAccount(String accountNumber) {
        Account account = accountRepository.findByAccountNumber(accountNumber)
                                .orElseThrow(() -> new ResourceNotFoundException("Account not found: " + accountNumber));

        if(account.getStatus() == AccountStatus.CLOSED) {
            throw new AccountClosedException("Account is closed: " + accountNumber);
        }

        return account;
    }

    private void checkMinimumBalance(AccountType type, BigDecimal newBalance) {
        if(type == AccountType.SAVINGS && newBalance.compareTo(new BigDecimal("1000")) < 0) {
            throw new InsufficientBalanceException("SAVINGS account must be maintain a minimum balance of 1000.");
        }
        if(type == AccountType.CURRENT && newBalance.compareTo(BigDecimal.ZERO) < 0) {
            throw new InsufficientBalanceException("CURRENT account cannot have negative balance.");
        }
    }
}
