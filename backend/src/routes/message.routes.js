import express from "express"
import { protectRoute } from "../middleware/auth.middleware.js";
import { getMessages, getUsers, sendMessages } from "../controllers/message.controllers.js";

const router = express.Router()

router.get("/users",protectRoute,getUsers)
router.post("/send/:id",protectRoute,sendMessages)
router.get("/:id",protectRoute,getMessages)

export default router;