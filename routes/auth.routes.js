const express = require("express")
const router = express.Router()
const authcontroller = require("../controllers/auth.controller")
const validate = require("../middleware/validation.middleware");
const { body } = require("express-validator");


router.post('/register',
    [body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("name").notEmpty()],validate, authcontroller.register)
router.post('/login', authcontroller.login)

module.exports = router