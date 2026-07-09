
import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

export const createAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 🔐 password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.admin.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// admin ke saare doctors
export const getAdminDoctors = async (req, res) => {
  const { id } = req.params

  const doctors = await prisma.doctor.findMany({
    where: { adminId: Number(id) }
  })

  res.json(doctors)
}