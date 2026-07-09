import express from "express"
import { createAdmin, getAdminDoctors } from "../controllers/admin.controller.js"

const router = express.Router()

router.post("/add", createAdmin)
router.get("/:id/doctors", getAdminDoctors)

export default router