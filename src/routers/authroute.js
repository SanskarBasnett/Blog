//auth routes ----------



const express = require("express");

const { register, login } = require("../controllers/authController");

const router = express.Router();







/**

 * @description routes for register

 * @route POST /api/auth/register

 * @method POST

 * @access Public

 * @body { username, email, password }

 * @returns { message, user } on success

 * @returns { error } on failure

 */



router.post("/register", register);

/**
 * @description routes for login
 * @route POST /api/auth/login
 * @method POST
 * @access Public
 * @body { email, password }
 * @returns { message, token, user } on success
 * @returns { error } on failure
 */
router.post("/login", login);

// http methods

// GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD

module.exports = router;