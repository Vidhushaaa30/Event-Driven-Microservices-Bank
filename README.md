# Event-Driven Microservices Bank (VBank)

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express.js-API-lightgrey)
![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue)
![Event Driven](https://img.shields.io/badge/Pattern-Event--Driven-orange)

A simplified banking system built using **microservices architecture** and **event-driven communication**.  
The system simulates core banking operations such as **account creation, transaction processing, fraud detection, and notifications** through independent services.

## System Architecture
```
Frontend Dashboard
|
v
Transaction Service
|
v
Event Bus
/
Fraud Service Notification Service
```
---

## Features

- Account creation service  
- Transaction processing using REST APIs  
- Fraud detection for high-value transactions  
- Notification generation after transactions  
- Event-driven communication using Node.js EventEmitter  
- Dashboard UI to perform transactions and view history  

---

## Tech Stack

**Backend**
- Node.js
- Express.js

**Frontend**
- HTML
- CSS
- JavaScript

**Architecture**
- Microservices
- Event-Driven Architecture
- REST APIs

---
## Screenshots

<img width="1898" height="879" alt="image" src="https://github.com/user-attachments/assets/22b62660-a652-4593-91b6-ef6aefa3807a" />

<img width="1128" height="331" alt="image" src="https://github.com/user-attachments/assets/a0e942da-ce04-40ee-97c2-57c378da99c4" />

## Project Structure
```
Event-Driven-Microservices-Bank
│
├── account-service
│ └── server.js
│
├── transaction-service
│ └── server.js
│
├── fraud-service
│ └── server.js
│
├── notification-service
│ └── server.js
│
├── frontend
│ └── index.html
│
├── event-bus.js
├── main.js
└── README.md
```

---

## Running the Project

Clone the repository and start the services:
git clone https://github.com/Vidhushaaa30/Event-Driven-Microservices-Bank.git
```
cd Event-Driven-Microservices-Bank
npm install
node main.js
```

Then open the frontend dashboard:

```
frontend/index.html
```

in your browser.

---

## Demo Workflow

1. Create a bank account  
2. Perform a transaction  
3. Fraud detection checks the transaction amount  
4. Notification is generated  
5. Transaction appears in the dashboard history  

---

## Concepts Demonstrated

- Microservices architecture  
- Event-driven systems  
- REST API development  
- Service decoupling using an event bus  
- Simulation of basic banking operations  

---

## Future Improvements

- Add database integration (MongoDB / PostgreSQL)  
- Containerize services using Docker  
- Use message brokers like Kafka or RabbitMQ  
- Implement authentication and user accounts  
- Add real-time UI updates
