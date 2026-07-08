const express = require('express');
const authController = require("../controllers/auth.controller")

const router = express.Router();

router.post("/register", authController.registerUser)
//instead of creating a (req,res)=>{} arrow function we created same function we wanted inside controller


module.exports = router;