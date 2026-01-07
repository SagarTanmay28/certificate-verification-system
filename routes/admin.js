const express = require("express");
const multer = require("multer");
const XLSX = require("xlsx");
const Certificate = require("../models/Certificate");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/upload", (req, res) => {
  res.render("admin-upload");
});

router.post("/upload", upload.single("file"), async (req, res) => {
  const workbook = XLSX.readFile(req.file.path);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);
  await Certificate.insertMany(data);
  res.send("Certificates Uploaded Successfully");
});

module.exports = router;
