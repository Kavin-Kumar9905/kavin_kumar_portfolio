package com.hearthandbrew.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hearthandbrew.api.model.ContactMessage;

@Repository 
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
    
}
