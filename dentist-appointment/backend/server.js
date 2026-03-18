const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Models (inside same file)
const Dentist = mongoose.model("Dentist", {
  name: String,
  clinicName: String
});

const Appointment = mongoose.model("Appointment", {
  patientName: String,
  age: Number,
  gender: String,
  appointmentDate: String,
  dentistName: String
});

// Routes

// Get dentists
app.get("/api/dentists", async (req, res) => {
  const data = await Dentist.find();
  res.json(data);
});

// Add dentist (for testing)
app.post("/api/dentists", async (req, res) => {
  const d = new Dentist(req.body);
  await d.save();
  res.json(d);
});

// Book appointment
app.post("/api/appointments", async (req, res) => {
  const a = new Appointment(req.body);
  await a.save();
  res.json({ message: "Booked" });
});

// Get appointments
app.get("/api/appointments", async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

// Server
app.listen(5000, () => console.log("Server running on 5000"));