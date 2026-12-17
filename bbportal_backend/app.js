import express from "express";
import cors from "cors";
// import { student_metadata_db } from "./config/db.js";
import logger from "./utils/logger.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import authenticateToken from "./utils/authenticateToken.js";
import userRoutes from "./routes/userRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:4173"], // only allow this origin
  }),
);

app.use((req, res, next) => {
  logger.info(`Request Received: ${req.method} ${req.url}`);
  next();
});

app.get("/favicon.ico", (req, res) => {
  return res.status(204).end;
});

app.use("/dashboard", authenticateToken, dashboardRoutes);

app.use("/calendar", authenticateToken, eventRoutes);

app.use("/student", authenticateToken, studentRoutes);

app.use("/user", authenticateToken, userRoutes);

app.use("/staff", authenticateToken, staffRoutes);

app.use("/teacher", authenticateToken, teacherRoutes);

app.use("/auth", authRoutes);

export default app;
