package com.hearthandbrew.api.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hearthandbrew.api.model.ContactMessage;
import com.hearthandbrew.api.service.ContactService;

@RestController 
@RequestMapping ("/api/contact")
@CrossOrigin (origins="*")
public class ContactController {
    @Autowired 
    private ContactService contactService;

    @PostMapping 
    public ContactMessage submitMessage(@Valid @RequestBody ContactMessage message) {
        return contactService.saveMessage(message);
    }

    @GetMapping 
    public List<ContactMessage> getAllMessages() {
        return contactService.getAllMessages();
    }
}
