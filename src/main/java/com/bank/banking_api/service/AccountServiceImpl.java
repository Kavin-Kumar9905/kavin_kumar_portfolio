package com.bank.banking_api.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bank.banking_api.exception.AccountClosedException;
import com.bank.banking_api.exception.InsufficientBalanceException;
import com.bank.banking_api.exception.ResourceNotFoundException;
import com.bank.banking_api.model.Account;
import com.bank.banking_api.model.AccountStatus;
import com.bank.banking_api.model.AccountType;
import com.bank.banking_api.model.Customer;
import com.bank.banking_api.model.Transaction;
import com.bank.banking_api.model.TransactionType;
import com.bank.banking_api.repository.AccountRepository;
import com.bank.banking_api.repository.CustomerRepository;
import com.bank.banking_api.repository.TransactionRepository;

@Service
public class AccountServiceImpl implements AccountService{

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Override
    public Account openAccount(Long customerId, String accountType, BigDecimal initialDeposit) {
        Customer customer = customerRepository.findById(customerId)
                                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        AccountType type = AccountType.valueOf(accountType.toUpperCase());

        if (type == AccountType.SAVINGS && initialDeposit.compareTo(new BigDecimal("1000")) < 0) {
            throw new InsufficientBalanceException("Minimum opening balance for SAVINGS must be 1000");
        }
        if (type == AccountType.CURRENT && initialDeposit.compareTo(new BigDecimal("5000")) < 0) {
            throw new InsufficientBalanceException("Minimum opening balance for CURRENT must be 5000");
        }

        Account account = new Account();
        account.setCustomer(customer);
        account.setAccountType(type);
        account.setBalance(initialDeposit);
        account.setStatus(AccountStatus.ACTIVE);
        account.setAccountNumber(generateAccountNumber());

        return accountRepository.save(account);
    }

    @Override
    public Account getAccountByNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                                .orElseThrow(() -> new ResourceNotFoundException("Account not found: " + accountNumber));
    }

    @Override
    public List<Account> getAccountsByCustomerId(Long customerId) {
        customerRepository.findById(customerId)
                            .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        return accountRepository.findByCustomerCustomerId(customerId);
    }

    @Override
    @Transactional
    public Account closeAccount(String accountNumber) {
        Account account = getAccountByNumber(accountNumber);

        if(account.getStatus() == AccountStatus.CLOSED) {
            throw new AccountClosedException("Account is already closed");
        }

        if(account.getBalance().compareTo(BigDecimal.ZERO) > 0) {
            
            Transaction withdrawTxn = new Transaction();
            withdrawTxn.setTransactionType(TransactionType.WITHDRAW);
            withdrawTxn.setAmount(account.getBalance());
            withdrawTxn.setBalanceAfter(BigDecimal.ZERO);
            withdrawTxn.setAccount(account);
            transactionRepository.save(withdrawTxn);

            account.setBalance(BigDecimal.ZERO);
        }

        account.setStatus(AccountStatus.CLOSED);
        return accountRepository.save(account);
    }

    private String generateAccountNumber() {
        return "ACC" + System.currentTimeMillis() + (int)(Math.random() * 1000);
    }
}
