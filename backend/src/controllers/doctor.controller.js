import prisma from "../config/prisma.js"
import bcrypt from "bcrypt";

export const createDoctor = async (req, res) => {
  try {
    // password hash karo
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // ashed password save karo
    const doctor = await prisma.doctor.create({
      data: {
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword, // ✅ yahan use hoga
        specialization: req.body.specialization,
        clinic: req.body.clinic,
        adminId: req.body.adminId
      }
    });

    res.json(doctor);

  } catch (err) {  
    res.status(500).json({ error: err.message });
  }
};

// doctor ke patients
export const getDoctorPatients = async (req, res) => {
  const { id } = req.params

  const patients = await prisma.patient.findMany({
    where: { doctorId: Number(id) }
  })

  res.json(patients)
}