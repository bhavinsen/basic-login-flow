
import express from "express";
import fs from "fs";
import { uploadDir } from "../constant.ts";

const router = express.Router();

router.get("/", (req, res) => {
  fs.readdir(uploadDir, (err, files) => {
    if (err) return res.status(500).json({ success: false, message: "Cannot read uploads" });
    const urls = files.map(f => `/uploads/${f}`);
    res.json({ success: true, images: urls });
  });
});

export default router;
