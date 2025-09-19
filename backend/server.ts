import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import type { Request, Response } from "express";
import { uploadDir, __dirname } from "./constant.js";

import imagesRouter from "./routes/images.js";
import loginRouter from "./routes/login.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(uploadDir));

app.use("/api/login", loginRouter);
app.use("/api/images", imagesRouter);

// Serve frontend build
const frontendBuildPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendBuildPath));
app.get(/.*/, (req: Request, res: Response) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
