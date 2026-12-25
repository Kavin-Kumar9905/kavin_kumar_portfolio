package com.bank.banking_api.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class AccountClosedException extends RuntimeException{
    public AccountClosedException(String message) {
        super(message);
    }
}
