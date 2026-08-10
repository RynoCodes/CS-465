const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

// define route for trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList) //GET method routes tripList
    .post(tripsController.tripsAddTrip); //POST Method Adds a trip

//GET method routes tripsFindByCode - requries parameters
//PUT method routes tripsUpdateTrip - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);

module.exports = router;
