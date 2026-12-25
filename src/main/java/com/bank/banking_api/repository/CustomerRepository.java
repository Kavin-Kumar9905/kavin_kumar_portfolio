package com.bank.banking_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bank.banking_api.model.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long>{
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
}
