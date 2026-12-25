package com.hearthandbrew.api.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hearthandbrew.api.model.MenuItems;
import com.hearthandbrew.api.service.MenuService;

@RestController 
@RequestMapping ("/api/menu")
@CrossOrigin (origins="http://localhost:5173/")
public class MenuController {
    @Autowired 
    private MenuService menuService;

    @GetMapping 
    public List<MenuItems> getAllMenuItems() {
        return menuService.getAllItems();
    }

    @GetMapping ("/{id}")
    public MenuItems getMenuItemById(@PathVariable String id) {
        return menuService.getItemById(id);
    }

    @GetMapping ("/category/{category}")
    public List<MenuItems> getMenuItemsByCategory(@PathVariable String category) {
        return menuService.getItemsByCategory(category);
    }
}
