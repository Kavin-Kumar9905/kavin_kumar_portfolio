# Banking Application API

A REST API for a banking system built with Spring Boot, Spring Data JPA, and MySQL.

## Features
- Customer registration (unique email and phone).
- Account opening (SAVINGS with min 1000, CURRENT with min 5000).
- Deposit, withdraw, and transfer money.
- Transaction history for each account.
- Close account (only when balance is zero, creates a WITHDRAW transaction).
- Global exception handling with proper HTTP status codes.

## Tech Stack
- Java 17
- Spring Boot 3
- Spring Data JPA
- MySQL
- Maven

## How to Run Locally
1. Create a MySQL database named `banking_db`.
2. Update `src/main/resources/application.properties` with your MySQL username and password.
3. Run the application: `./mvnw spring-boot:run`.
4. Test endpoints with Postman.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/customers` | Register a customer |
| GET | `/api/customers` | List all customers |
| GET | `/api/customers/{id}` | View a customer |
| PUT | `/api/customers/{id}` | Update a customer |
| DELETE | `/api/customers/{id}` | Delete a customer (no active accounts) |
| POST | `/api/accounts` | Open an account |
| GET | `/api/accounts/{accountNumber}` | View account and balance |
| GET | `/api/customers/{id}/accounts` | List accounts of a customer |
| POST | `/api/accounts/{accountNumber}/deposit` | Deposit money |
| POST | `/api/accounts/{accountNumber}/withdraw` | Withdraw money |
| POST | `/api/transfers` | Transfer money |
| PATCH | `/api/accounts/{accountNumber}/close` | Close an account |
| GET | `/api/accounts/{accountNumber}/transactions` | Transaction history |

## Test Cases
All 6 test cases from the project PDF were executed and passed. See the `postman_test.pdf` file for details.

## Author
Kavin Kumar -- github.com/Kavin-Kumar9905