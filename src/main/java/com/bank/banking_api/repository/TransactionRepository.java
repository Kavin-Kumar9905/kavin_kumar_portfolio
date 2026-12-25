package com.bank.banking_api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bank.banking_api.model.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long>{
    List<Transaction> findByAccountAccountIdOrderByTimestampDesc(Long accountId);
}
