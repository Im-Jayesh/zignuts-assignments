const router = require('express').Router();
// require("dotenv").config();
const { signup, signin } = require("../controllers/user.controller")

router.post("/signup", signup)

router.post("/signin", signin)

module.exports = router;