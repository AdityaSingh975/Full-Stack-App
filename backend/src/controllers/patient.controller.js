import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

export const createPatient = async (req, res) => {
  try {
    // password hash 
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    //hashed password save karo
    const patient = await prisma.patient.create({
      data: {
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,   //  yahan use hoga
        doctorId: req.body.doctorId
      }
    });

    res.json(patient);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};