require("dotenv").config();
const connectDB = require("./config/db");
const app = require("./app");
const { port } = require("./config/server");

/// if use rabbit mq.
// const { connectQueue } = require("./config/rabbitmq");
// const startServer = async () => {
//   await connectDB();
//   await connectQueue();

//   app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
//   });
// };

//startServer();


connectDB();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


