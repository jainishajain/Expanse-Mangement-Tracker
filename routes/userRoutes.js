const express = require("express");
const { 
    loginController,
    registerController,
} = require("../controllers/userController");

const router = express.Router();

//routers
//POST || LOGIN USER
router.post("/login", loginController);

//POST || REGISTER user
router.post("/register", registerController);
module.exports = router;