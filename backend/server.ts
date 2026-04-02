import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";

// App setup
const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: "*" }
});

const PORT = Number(process.env.PORT) || 10000;

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI as string)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// ================== SCHEMAS ==================

const Appointment = mongoose.model("Appointment", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  patient_id: String,
  service_type: String,
  price: Number,
  status: { type: String, default: "pending" },
  scheduled_at: String,
  patient_name: String,
  patient_email: String,
  patient_phone: String,
  patient_address: String,
  doctor_name: String,
  doctor_contact: String,
  doctor_eta: String,
  is_new: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
}));

const Blog = mongoose.model("Blog", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  excerpt: String,
  content: String,
  image_url: String,
  created_at: { type: Date, default: Date.now }
}));

const Career = mongoose.model("Career", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  requirements: String,
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
}));

const Inquiry = mongoose.model("Inquiry", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  email: String,
  phone: String,
  message: String,
  created_at: { type: Date, default: Date.now }
}));

const Doctor = mongoose.model("Doctor", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  speciality: String,
  photo_url: String,
  created_at: { type: Date, default: Date.now }
}));

// ================== ROUTES ==================

// Health check
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// Doctors
app.get("/api/doctors", async (req, res) => {
  const data = await Doctor.find().sort({ created_at: -1 });
  res.json(data);
});

app.post("/api/doctors", async (req, res) => {
  await Doctor.create(req.body);
  res.json({ success: true });
});

app.delete("/api/doctors/:id", async (req, res) => {
  await Doctor.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// Blogs
app.get("/api/blogs", async (req, res) => {
  const data = await Blog.find().sort({ created_at: -1 });
  res.json(data);
});

app.post("/api/blogs", async (req, res) => {
  await Blog.create(req.body);
  res.json({ success: true });
});

app.delete("/api/blogs/:id", async (req, res) => {
  await Blog.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// Careers
app.get("/api/careers", async (req, res) => {
  const data = await Career.find({ is_active: true });
  res.json(data);
});

app.post("/api/careers", async (req, res) => {
  await Career.create(req.body);
  res.json({ success: true });
});

app.delete("/api/careers/:id", async (req, res) => {
  await Career.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// Inquiries
app.post("/api/inquiries", async (req, res) => {
  await Inquiry.create(req.body);
  res.json({ success: true });
});

app.get("/api/admin/inquiries", async (req, res) => {
  const data = await Inquiry.find().sort({ created_at: -1 });
  res.json(data);
});

// Bookings
app.get("/api/admin/bookings", async (req, res) => {
  const data = await Appointment.find().sort({ created_at: -1 });
  await Appointment.updateMany({ is_new: true }, { is_new: false });
  res.json(data);
});

app.post("/api/bookings", async (req, res) => {
  const booking = await Appointment.create(req.body);

  io.emit("notification", {
    type: "new_booking",
    message: "New Booking Received",
    data: booking
  });

  res.json({ success: true });
});

app.get("/api/my-bookings/:patient_id", async (req, res) => {
  const data = await Appointment.find({ patient_id: req.params.patient_id });
  res.json(data);
});

// Admin Actions
app.post("/api/admin/assign-doctor", async (req, res) => {
  const { id, name, contact, eta } = req.body;

  const booking = await Appointment.findOneAndUpdate(
    { id },
    {
      status: "assigned",
      doctor_name: name,
      doctor_contact: contact,
      doctor_eta: eta
    },
    { new: true }
  );

  io.emit("notification", {
    type: "doctor_assigned",
    data: booking
  });

  res.json({ success: true });
});

app.post("/api/admin/complete-booking", async (req, res) => {
  const { id } = req.body;
  await Appointment.updateOne({ id }, { status: "completed" });
  res.json({ success: true });
});

// ================== START ==================

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});