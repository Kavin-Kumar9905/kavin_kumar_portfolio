package com.bank.banking_api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Entity 
@Table(name="customers")
public class Customer {

    @Id 
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long customerId;

    @NotBlank(message="Name is required")
    @Column(nullable=false)
    private String name;

    @NotBlank(message="Email is required")
    @Email(message="Enter a vlid email address")
    @Column(nullable=false, unique=true)
    private String email;

    @NotBlank(message="Phone number is required")
    @Pattern(regexp="^[0-9]{10}$", message="Phone number must be exactly 10 digits")
    @Column(nullable=false, unique=true, length=10)
    private String phone;

    @Column
    private String address;

    //Default constructor for JPA
    public Customer() {}

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
