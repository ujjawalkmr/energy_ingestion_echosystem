require("dotenv").config();
const amqp = require("amqplib");
const connectDB = require("../config/db");
const Energy = require("../models/energy.model");

const QUEUE_NAME = "energyQueue";

const startWorker = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Connect to RabbitMQ
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, { durable: true });

    console.log("Worker started and waiting for messages...");

    channel.consume(
      QUEUE_NAME,
      async (msg) => {
        if (msg !== null) {
          try {
            const data = JSON.parse(msg.content.toString());

            console.log("Data Received:", data.deviceId);

            // Save into MongoDB
            await Energy.create(data);

            console.log("Data saved to DB");

            channel.ack(msg); // acknowledge
          } catch (error) {
            console.error("Error processing message:", error);
          }
        }
      },
      { noAck: false }
    );
  } catch (error) {
    console.error("Worker error:", error);
  }
};

startWorker();
