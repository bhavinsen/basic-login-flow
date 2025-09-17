import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import type { Request, Response } from "express";
import { uploadDir } from "./constant.ts";

import imagesRouter from "./routes/images.ts";
import loginRouter from "./routes/login.ts";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(uploadDir));

app.use("/api/login", loginRouter);
app.use("/api/images", imagesRouter);

const frontendBuildPath = path.join(process.cwd(), "../../frontend/dist");
if (fs.existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
  app.get(/.*/, (req: Request, res: Response) =>
    res.sendFile(path.join(frontendBuildPath, "index.html"))
  );
}

export default app;


if (require.main === module) {
const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server listening on ${port}`));
}