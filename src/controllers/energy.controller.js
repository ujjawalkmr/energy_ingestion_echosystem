const energyService = require("../services/energy.service");

exports.ingestEnergyData = async (req, res, next) => {
  try {
    const result = await energyService.processEnergyData(req.body);

    res.status(200).json({
      success: true,
      message: "Data ingested successfully",
      count: Array.isArray(result) ? result.length : 1
    });
  } catch (error) {
    next(error);
  }
};

exports.getDeviceEnergy = async (req, res, next) => {
  try {
    const data = await energyService.getDeviceEnergy(req.params.deviceId);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

exports.getTotalEnergy = async (req, res, next) => {
  try {
    const data = await energyService.getTotalEnergy();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
