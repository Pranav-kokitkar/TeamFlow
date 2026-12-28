import express from "express";
import userRoutes from "./modules/auth/user.routes.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/auth", userRoutes);

export default app;
