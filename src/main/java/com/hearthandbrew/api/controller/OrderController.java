package com.hearthandbrew.api.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hearthandbrew.api.dto.OrderRequest;
import com.hearthandbrew.api.model.Order;
import com.hearthandbrew.api.model.OrderStatusHistory;
import com.hearthandbrew.api.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest request) {
        return new ResponseEntity<>(orderService.placeOrder(request), HttpStatus.CREATED);
    }

    @GetMapping("/my-orders")
    public List<Order> getMyOrders(@RequestParam String email) {
        return orderService.getMyOrders(email);
    }

    @GetMapping("/{orderId}/status-history")
    public List<OrderStatusHistory> getOrderStatusHistory(@PathVariable Long orderId) {
        return orderService.getStatusHistory(orderId);
    }

    @PatchMapping("/{orderId}/cancel")
    public Order cancelOrder(@PathVariable Long orderId) {
        return orderService.cancelOrder(orderId);
    }
}
