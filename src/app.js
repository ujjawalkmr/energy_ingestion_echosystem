const express = require("express");
const morgan = require("morgan");
const energyRoutes = require("./routes/energy.routes");
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.use("/api/energy", energyRoutes);

app.use(errorHandler);

module.exports = app;
