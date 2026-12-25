package com.bank.banking_api.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class DuplicateResouceException extends RuntimeException{
    public DuplicateResouceException(String message) {
        super(message);
    }
}
