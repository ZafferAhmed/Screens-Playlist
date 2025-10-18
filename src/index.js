import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import screenRoutes from "./routes/screens.js";
import playlistRoutes from "./routes/playlists.js";
import authRoutes from "./routes/auth.js";
import { swaggerUi, specs } from "../swagger.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

app.use("/auth", authRoutes);
app.use("/screens", screenRoutes);
app.use("/playlists", playlistRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
