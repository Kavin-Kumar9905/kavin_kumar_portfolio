package com.hearthandbrew.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hearthandbrew.api.exception.MenuItemNotFoundException;
import com.hearthandbrew.api.model.MenuItems;
import com.hearthandbrew.api.repository.MenuItemRepository;

@Service 
public class MenuService {
    @Autowired 
    private MenuItemRepository menuItemRepository;

    public List<MenuItems> getAllItems() {
        return menuItemRepository.findAll();
    }

    public MenuItems getItemById(String id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new MenuItemNotFoundException("Menu item not found with id: " + id));
    }

    public List<MenuItems> getItemsByCategory(String category) {
        return menuItemRepository.findByCategory(category);
    }
}
