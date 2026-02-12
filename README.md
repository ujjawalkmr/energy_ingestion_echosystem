# energy_ingestion_echosystem

# Description
 Receiving energy consumption data
 Storing energy data in MongoDB
 Publishing events to RabbitMQ
 Consuming events from other services (if required)

# Architecture
 This service follows:
  --> Microservices architecture
  --> Event-driven communication
  --> Loose coupling using RabbitMQ
  -->Eventual consistency model

Note : The service does NOT directly call other services via HTTP.
       All inter-service communication happens through message queues (if require).

# How It Works
  When Energy Data is Created
   --> Client sends request to Energy API.
   --> Energy Service stores data in its own MongoDB.
   --> After successful save, it publishes an event to RabbitMQ.

Note : Other services if add in feature (e.g., Billing Service) consume the event and update their own database.

# Flow:
  Client → Energy API → MongoDB → RabbitMQ → Other Services

# Project Structure
   src/
 ├── config/
 ├── controllers/
 ├── routes/
 ├── services/
 ├── models/
 ├── workers/
 ├── app.js
 └── server.js

# Tech Stack
   --> Node.js
   --> Express.js
   --> MongoDB
   --> Mongoose
   --> RabbitMQ

# Environment Variables
  PORT=5000
  MONGO_URI=mongodb://127.0.0.1:27017/energy_engine
  RABBITMQ_URL=amqp://localhost (your local host)
