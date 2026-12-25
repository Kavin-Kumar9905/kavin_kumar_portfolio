package com.bank.banking_api.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bank.banking_api.model.Account;

public interface AccountRepository extends JpaRepository<Account, Long>{
    Optional<Account> findByAccountNumber(String accountNumber);
    List<Account> findByCustomerCustomerId(Long customerId);
}
