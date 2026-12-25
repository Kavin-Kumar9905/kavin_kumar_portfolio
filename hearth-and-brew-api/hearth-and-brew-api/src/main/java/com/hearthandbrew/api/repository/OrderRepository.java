package com.hearthandbrew.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hearthandbrew.api.model.Order;
import com.hearthandbrew.api.model.OrderStatus;
import com.hearthandbrew.api.model.User;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomer(User customer);
    List<Order> findByDeliveryPerson(User deliveryPerson);
    List<Order> findByStatus(OrderStatus status);
}
