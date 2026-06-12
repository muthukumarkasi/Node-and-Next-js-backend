const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/middleware");
const authController = require("../controllers/auth.controller");
router.get("/profile", authMiddleware, authController.profile);
router.post("/login", authController.login);
router.post("/register", authController.register);
router.get(
    "/profile",
    authMiddleware,
    authController.profile
);
router.put(
    "/profile",
    authMiddleware,
    authController.updateProfile
);
router.put(
    "/change-password",
    authMiddleware,
    authController.changePassword
);
module.exports = router;