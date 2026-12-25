package com.bank.banking_api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bank.banking_api.exception.DuplicateResouceException;
import com.bank.banking_api.exception.ResourceNotFoundException;
import com.bank.banking_api.model.Account;
import com.bank.banking_api.model.AccountStatus;
import com.bank.banking_api.model.Customer;
import com.bank.banking_api.repository.AccountRepository;
import com.bank.banking_api.repository.CustomerRepository;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public Customer registerCustomer(Customer customer) {
        if (customerRepository.existsByEmail(customer.getEmail())) {
            throw new DuplicateResouceException("Email already exists: " + customer.getEmail());
        }
        if (customerRepository.existsByPhone(customer.getPhone())) {
            throw new DuplicateResouceException("Phone already exists: " + customer.getPhone());
        }
        return customerRepository.save(customer);
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
    }

    @Override
    public Customer updateCustomer(Long id, Customer updatedCustomer) {
        Customer existing = getCustomerById(id);
        existing.setName(updatedCustomer.getName());
        existing.setAddress(updatedCustomer.getAddress());
        return customerRepository.save(existing);
    }

    @Override
    public void deleteCustomer(Long id) {
        Customer customer = getCustomerById(id);
        List<Account> accounts = accountRepository.findByCustomerCustomerId(id);
        boolean hasActiveAccount = accounts.stream()
                .anyMatch(acc -> acc.getStatus() == AccountStatus.ACTIVE);
        if (hasActiveAccount) {
            throw new IllegalStateException("Cannot delete customer with active accounts.");
        }
        customerRepository.delete(customer);
    }
}