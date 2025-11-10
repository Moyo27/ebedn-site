import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs-extra";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  },
});

const upload = multer({ storage });

// 📤 Файл хуулах
app.post("/upload", upload.single("file"), async (req, res) => {
  const fileInfo = {
    name: req.file.originalname,
    filename: req.file.filename,
    category: req.body.category,
    path: `/uploads/${req.file.filename}`,
    uploadedAt: new Date().toISOString(),
  };

  await fs.ensureFile("data/files.json");
  const files = JSON.parse(await fs.readFile("data/files.json", "utf8") || "[]");
  files.push(fileInfo);
  await fs.writeFile("data/files.json", JSON.stringify(files, null, 2));

  res.json({ success: true, file: fileInfo });
});

// 📋 Файлын жагсаалт авах
app.get("/files", async (req, res) => {
  try {
    const data = await fs.readFile("data/files.json", "utf8");
    res.json(JSON.parse(data || "[]"));
  } catch {
    res.json([]);
  }
});

app.listen(3000, () => console.log("✅ EBEDN backend running on port 3000"));
