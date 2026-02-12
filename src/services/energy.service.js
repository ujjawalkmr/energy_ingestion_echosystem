const Energy = require("../models/energy.model");

//// if rabitmq add
// const { getChannel, QUEUE_NAME } = require("../config/rabbitmq");

// /// inserting energy (NOW SENDS TO QUEUE)
// exports.processEnergyData = async (data) => {
//   const channel = getChannel();

//   if (Array.isArray(data)) {
//     data.forEach((item) => {
//       channel.sendToQueue(
//         QUEUE_NAME,
//         Buffer.from(JSON.stringify(item)),
//         { persistent: true }
//       );
//     });
//   } else {
//     channel.sendToQueue(
//       QUEUE_NAME,
//       Buffer.from(JSON.stringify(data)),
//       { persistent: true }
//     );
//   }

//   return true;
// };



/// inserting energy 
exports.processEnergyData = async (data) => {
  if (Array.isArray(data)) {
    return await Energy.insertMany(data, { ordered: false });
  } else {
    return await Energy.create(data);
  }
};

/// fetching energy by id
exports.getDeviceEnergy = async (deviceId) => {
  return await Energy.find({ deviceId }).sort({ timestamp: -1 });
};

/// fetching total energy
exports.getTotalEnergy = async () => {
  return await Energy.aggregate([
    {
      $group: {
        _id: "$deviceId",
        totalEnergy: { $sum: "$energyConsumed" }
      }
    }
  ]);
};
