# Hearth & Brew API

A REST API for a coffee shop built with Spring Boot, MySQL, and JPA. It supports menu browsing, contact form submissions, user authentication, and a full order lifecycle (place, confirm, prepare, out for delivery, deliver).

## Features

- **Menu API**: GET all items, GET by ID, GET by category.
- **Contact API**: POST a message, GET all messages.
- **Authentication**: User registration and login with BCrypt password hashing and JWT token generation.
- **Order API**: Place orders, view my orders, view order status history, cancel orders.
- **Admin API**: View all orders, assign delivery person, update order status (confirm, prepare).
- **Delivery API**: View assigned orders, update order status (out for delivery, delivered).
- **Exception Handling**: Global exception handler for 404, 400, 409, and validation errors.
- **Order Lifecycle Validation**: Enforces valid status transitions (PENDING → CONFIRMED → PREPARING → OUT_FOR_DELIVERY → DELIVERED).

## Tech Stack

- Java 17
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT (jjwt)
- MySQL
- Maven

## How to Run Locally

1. Create a MySQL database named `hearth_and_brew_db`.
2. Update `src/main/resources/application.properties` with your MySQL username and password.
3. Run the application: `./mvnw spring-boot:run`.
4. Test endpoints with Postman.

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive a JWT token |

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get all menu items |
| GET | `/api/menu/{id}` | Get one item by ID |
| GET | `/api/menu/category/{category}` | Get items by category |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit a contact form |
| GET | `/api/contact` | Get all contact messages |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Place a new order |
| GET | `/api/orders/my-orders` | Get orders for the current customer |
| GET | `/api/orders/{orderId}/status-history` | Get order status history |
| PATCH | `/api/orders/{orderId}/cancel` | Cancel an order (PENDING or CONFIRMED only) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/orders` | Get all orders |
| PATCH | `/api/admin/orders/{id}/assign?deliveryPersonId={id}` | Assign a delivery person |
| PATCH | `/api/admin/orders/{id}/status?status=CONFIRMED` | Confirm an order |
| PATCH | `/api/admin/orders/{id}/status?status=PREPARING` | Mark an order as preparing |

### Delivery
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/delivery/orders` | Get orders assigned to the delivery person |
| PATCH | `/api/delivery/orders/{id}/status?status=OUT_FOR_DELIVERY` | Mark an order out for delivery |
| PATCH | `/api/delivery/orders/{id}/status?status=DELIVERED` | Mark an order as delivered |

## Security Note

Authentication is implemented with JWT token generation (via `/api/auth/register` and `/api/auth/login`). For this project, role-based access control is not enforced; all endpoints are accessible for demonstration purposes. In a production system, role-based access control would be enforced using Spring Security's `hasRole` and `@PreAuthorize` annotations.

## Order Lifecycle

PENDING → CONFIRMED → PREPARING → OUT_FOR_DELIVERY → DELIVERED
↓
CANCELLED (only from PENDING or CONFIRMED)


Invalid status transitions are rejected with a `500` or `400` error message.