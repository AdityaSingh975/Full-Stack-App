import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ✅ LOGIN (common for all)
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    let user;

    if (role === "admin") {
      user = await prisma.admin.findUnique({ where: { email } });
    } else if (role === "doctor") {
      user = await prisma.doctor.findUnique({ where: { email } });
    } else if (role === "patient") {
      user = await prisma.patient.findUnique({ where: { email } });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      role,
      redirect: `/${role}`   // 🔥 frontend redirect ke liye
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ LOGOUT
export const logout = (req, res) => {
  res.json({ message: "Logout successful (delete token in frontend)" });
};