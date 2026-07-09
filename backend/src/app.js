import express from "express"
import adminRoutes from "./routes/admin.routes.js"
import doctorRoutes from "./routes/doctor.routes.js"
import patientRoutes from "./routes/patient.routes.js"
import {connectDB} from "../src/config/db.js"
import prisma from "./config/prisma.js"
import authRoutes from "./routes/auth.routes.js";
import cors from "cors";
const app = express()

app.use(express.json())
app.use(cors())
connectDB()
app.use("/admin", adminRoutes)
app.use("/doctor", doctorRoutes)
app.use("/patient", patientRoutes)
app.use("/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("API working");
});
async function testDB() {
  const admins = await prisma.admin.findMany();
  console.log("Admin:", admins);
}
 
testDB();
export default app;