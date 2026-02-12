const express = require("express");
const router = express.Router();
const energyController = require("../controllers/energy.controller");

router.post("/ingest", energyController.ingestEnergyData);
router.get("/:deviceId", energyController.getDeviceEnergy);
router.get("/aggregate/total", energyController.getTotalEnergy);

module.exports = router;
