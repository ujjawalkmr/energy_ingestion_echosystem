const amqp = require("amqplib");

let channel;

const QUEUE_NAME = "energyQueue";

const connectQueue = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, { durable: true });

    console.log("RabbitMQ connected");
  } catch (error) {
    console.error("RabbitMQ connection failed:", error);
  }
};

const getChannel = () => {
  if (!channel) throw new Error("RabbitMQ channel not initialized");
  return channel;
};

module.exports = {
  connectQueue,
  getChannel,
  QUEUE_NAME,
};
