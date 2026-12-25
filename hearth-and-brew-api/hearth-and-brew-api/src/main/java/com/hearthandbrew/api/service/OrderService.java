package com.hearthandbrew.api.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hearthandbrew.api.dto.OrderItemRequest;
import com.hearthandbrew.api.dto.OrderRequest;
import com.hearthandbrew.api.exception.MenuItemNotFoundException;
import com.hearthandbrew.api.exception.ResourceNotFoundException;
import com.hearthandbrew.api.model.MenuItems;
import com.hearthandbrew.api.model.Order;
import com.hearthandbrew.api.model.OrderItem;
import com.hearthandbrew.api.model.OrderStatus;
import com.hearthandbrew.api.model.OrderStatusHistory;
import com.hearthandbrew.api.model.Role;
import com.hearthandbrew.api.model.User;
import com.hearthandbrew.api.repository.MenuItemRepository;
import com.hearthandbrew.api.repository.OrderRepository;
import com.hearthandbrew.api.repository.OrderStatusHistoryRepository;
import com.hearthandbrew.api.repository.UserRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OrderStatusHistoryRepository orderStatusHistoryRepository;

    public Order placeOrder(OrderRequest request) {
        String email = request.getCustomerEmail();
        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + email));

        Order order = new Order();
        order.setCustomer(customer);
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setStatus(OrderStatus.PENDING);

        List<OrderItem> items = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.getItems()) {
            MenuItems menuItem = menuItemRepository.findById(itemReq.getMenuItemId())
                    .orElseThrow(() -> new MenuItemNotFoundException("Menu item not found: " + itemReq.getMenuItemId()));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setMenuItem(menuItem);
            item.setQuantity(itemReq.getQuantity());
            item.setPriceAtOrder(menuItem.getPrice());

            total = total.add(menuItem.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity())));
            items.add(item);
        }

        // Set total and items BEFORE saving
        order.setTotalAmount(total);
        order.setItems(items);

        // Save the order only after all fields are set
        Order savedOrder = orderRepository.save(order);
        orderStatusHistoryRepository.save(new OrderStatusHistory(savedOrder, OrderStatus.PENDING));

        return savedOrder;
    }

    public List<Order> getMyOrders(String email) {
        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + email));
        return orderRepository.findByCustomer(customer);
    }

    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status);
    }

    public List<OrderStatusHistory> getStatusHistory(Long orderId) {
        @SuppressWarnings("unused")
        Order order = orderRepository.findById(orderId)
                        .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));
        return orderStatusHistoryRepository.findByOrderIdOrderByChangedAtAsc(orderId);
    }

    public Order assignDelivery(Long orderId, Long deliveryPersonId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));

        User deliveryPerson = userRepository.findById(deliveryPersonId)
                .orElseThrow(() -> new ResourceNotFoundException("Delivery person not found: " + deliveryPersonId));

        if (deliveryPerson.getRole() != Role.DELIVERY) {
            throw new RuntimeException("User is not a delivery person.");
        }

        order.setDeliveryPerson(deliveryPerson);
        Order savedOrder = orderRepository.save(order);
        return savedOrder;
    }

    private void validateStatusTransition(OrderStatus current, OrderStatus next) {
        boolean valid = switch(current) {
            case PENDING -> next == OrderStatus.CONFIRMED || next == OrderStatus.CANCELLED;
            case CONFIRMED -> next == OrderStatus.PREPARING || next == OrderStatus.CANCELLED;
            case PREPARING -> next == OrderStatus.OUT_FOR_DELIVERY;
            case OUT_FOR_DELIVERY -> next == OrderStatus.DELIVERED;
            case DELIVERED, CANCELLED -> false;
        };

        if(!valid) {
            throw new IllegalStateException("Invalid status transition from " + current + " to " + next);
        }
    }

    public Order updateStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
                        .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));

        validateStatusTransition(order.getStatus(), newStatus);
        order.setStatus(newStatus);

        Order saveOrder = orderRepository.save(order);
        orderStatusHistoryRepository.save(new OrderStatusHistory(saveOrder, newStatus));
        return saveOrder;
    }

    public Order cancelOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
                        .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));

        if (order.getStatus() != OrderStatus.PENDING && order.getStatus() != OrderStatus.CONFIRMED) {
            throw new IllegalStateException("Cannot cancel order in status: " + order.getStatus());
        }

        order.setStatus(OrderStatus.CANCELLED);
        Order savedOrder = orderRepository.save(order);
        orderStatusHistoryRepository.save(new OrderStatusHistory(savedOrder, OrderStatus.CANCELLED));
        return savedOrder;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersForDelivery(String email) {
        User delivery = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Delivery person not found: " + email));
        return orderRepository.findByDeliveryPerson(delivery);
    }
}