import { Router } from "express";
import * as userController from "./user.services.js";

const router = Router();

router.post("/signup", userController.createUser);
router.put("/:id", userController.updateUser);
router.get("/by-email", userController.findUserByEmail);
router.get("/:id", userController.findUserById);

export default router;
