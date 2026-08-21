const express = require("express");
const router = express.Router();
const jwt = require('jsonwebtoken'); //Enable JSON Web Tokens

const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
    //console.log('In Middleware');
    const authHeader = req.headers['authorization'];
    if (authHeader == null) {
        console.log('AuthHeader Required but not Present');
        return res.sendStatus(401);
    }
    let headers = authHeader.split(' ');
    if (headers.length < 1) {
        console.log('Not enough tokens in AuthHeader' + headers.length);
        return res.sendStatus(501);
    }
    const token = authHeader.split(' ')[1];
    // console.log('Token: ' + token);
    if (token == null) {
        console.log('Null Bearer Token');
        return res.sendStatus(401);
    }
    //console.log(Process.env.JWT_SECRET);
    //console.log(jwt.decode(token));
    const verified = jwt.verify(token, process.env.JWT_SECRET,
        (err, verified) => {
        if (err) {
            return res.sendStatus(401).json('Token Validation Error!');
        }
        req.auth = verified; // Set the auth param to decode object
    });
    next(); // we need to continue our this will hang forever
}

router.route("/register").post(authController.register);
// router.route("/login").post(authController.login);

// define route for trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList)         //GET method routes tripList
    .post(authenticateJWT, tripsController.tripsAddTrip);   //POST Method Adds a trip

//GET method routes tripsFindByCode - requries parameters
//PUT method routes tripsUpdateTrip - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip);

//define route for login endpoint
router
    .route('/login')
    .post(authController.login);

module.exports = router;
