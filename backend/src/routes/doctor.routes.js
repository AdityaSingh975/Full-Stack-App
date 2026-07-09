import express from "express"
import { createDoctor, getDoctorPatients } from "../controllers/doctor.controller.js"

const router = express.Router()

router.post("/add", createDoctor)
router.get("/:id/patients", getDoctorPatients)

export default router 