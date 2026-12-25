package com.hearthandbrew.api.controller;

import com.hearthandbrew.api.model.Order;
import com.hearthandbrew.api.model.OrderStatus;
import com.hearthandbrew.api.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery")
@CrossOrigin(origins = "*")
public class DeliveryController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/orders")
    public List<Order> getAssignedOrders(@RequestParam String email) {
        return orderService.getOrdersForDelivery(email);
    }

    @PatchMapping("/orders/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return orderService.updateStatus(id, status);
    }
}