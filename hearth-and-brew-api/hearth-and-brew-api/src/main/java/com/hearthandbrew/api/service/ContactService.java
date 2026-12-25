package com.hearthandbrew.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hearthandbrew.api.model.ContactMessage;
import com.hearthandbrew.api.repository.ContactMessageRepository;

@Service 
public class ContactService {
    @Autowired 
    private ContactMessageRepository contactMessageRepository;

    public ContactMessage saveMessage(ContactMessage message) {
        return contactMessageRepository.save(message);
    }

    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAll();
    }
}
