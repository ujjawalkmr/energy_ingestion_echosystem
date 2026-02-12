const fs = require("fs");

exports.logToFile = (message) => {
  fs.appendFileSync("logs.txt", `${new Date()} - ${message}\n`);
};
