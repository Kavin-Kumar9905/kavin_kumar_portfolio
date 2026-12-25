package com.hearthandbrew.api.controller;

import com.hearthandbrew.api.model.Order;
import com.hearthandbrew.api.model.OrderStatus;
import com.hearthandbrew.api.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/orders")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PatchMapping("/orders/{id}/assign")
    public Order assignOrder(@PathVariable Long id, @RequestParam Long deliveryPersonId) {
        return orderService.assignDelivery(id, deliveryPersonId);
    }

    @PatchMapping("/orders/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return orderService.updateStatus(id, status);
    }
}