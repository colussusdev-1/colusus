import express from "express";

import {
  register,
  login,
  checkEmail,
  changePassword,
} from "./auth.controller.js";

import authenticate from "../../middleware/auth.middleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/

router.post("/register", register);

router.post("/login", login);

router.post("/check-email", checkEmail);

/*
|--------------------------------------------------------------------------
| PROTECTED ROUTES
|--------------------------------------------------------------------------
*/

router.patch(
  "/change-password",
  authenticate,
  changePassword,
);

export default router;