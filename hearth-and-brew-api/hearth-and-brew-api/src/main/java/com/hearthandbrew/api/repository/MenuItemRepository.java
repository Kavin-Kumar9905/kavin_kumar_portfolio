package com.hearthandbrew.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hearthandbrew.api.model.MenuItems;

@Repository 
public interface MenuItemRepository extends JpaRepository<MenuItems, String>{
    List<MenuItems> findByCategory(String category);
}
