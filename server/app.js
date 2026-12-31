import express from "express";
import userRoutes from "./modules/auth/userRoutes.js";
import workspaceRoutes from "./modules/workspace/workspaceroutes.js";
import membershipRoutes from "./modules/membership/membershipRoutes.js";
import cors from "cors";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/auth", userRoutes);
app.use("/api/workspace", authMiddleware, workspaceRoutes);
app.use("/api/membership", authMiddleware, membershipRoutes);

export default app;
