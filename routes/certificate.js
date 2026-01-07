const express = require("express");
const PDFDocument = require("pdfkit");
const Certificate = require("../models/Certificate");

const router = express.Router();

router.post("/search", async (req, res) => {
  const cert = await Certificate.findOne({ certificateId: req.body.certificateId });
  if (!cert) return res.send("Invalid Certificate ID");
  res.render("certificate", { cert });
});

router.get("/download/:id", async (req, res) => {
  const cert = await Certificate.findOne({ certificateId: req.params.id });
  if (!cert) return res.send("Not found");

  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.fontSize(24).text("INTERNSHIP CERTIFICATE", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`This certifies that ${cert.studentName}`);
  doc.text(`Domain: ${cert.domain}`);
  doc.text(`Duration: ${cert.startDate} to ${cert.endDate}`);
  doc.text(`Certificate ID: ${cert.certificateId}`);

  doc.end();
});

module.exports = router;
