import express from "express";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";
import fs from "fs";
import dns from "dns";

// Force Node.js to use Google DNS to resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '1.1.1.1']);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Standard connection string format (non-SRV) often works better on restricted networks
const MONGODB_URI = "mongodb+srv://atif:atif123@cluster0.bqfye8r.mongodb.net/?appName=Cluster0";
const DATA_FILE = path.join(__dirname, "zyvara_data.json");

// Mock Data Store for Fallback
let localData: any = {
  appointments: [],
  blogs: [
    { id: "blog_1", title: "The Future of Home Healthcare in India", excerpt: "How technology is bridging the gap between hospitals and homes.", content: "Full content about home healthcare trends...", image_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80", created_at: new Date() },
    { id: "blog_2", title: "Managing Chronic Conditions at Home", excerpt: "Tips for elderly care and long-term health management.", content: "Detailed guide on chronic care...", image_url: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80", created_at: new Date() },
    { id: "blog_3", title: "Why Home Visits are Better for Kids", excerpt: "Reducing anxiety and improving outcomes for pediatric patients.", content: "Pediatric home visit benefits...", image_url: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80", created_at: new Date() }
  ],
  careers: [
    { id: "career_1", title: "Registered Nurse (Home Care)", requirements: "3+ years experience, ICU background preferred, valid license.", is_active: true, created_at: new Date() },
    { id: "career_2", title: "General Physician", requirements: "MBBS with 5+ years experience, passion for home health.", is_active: true, created_at: new Date() }
  ],
  inquiries: [],
  doctors: [
    { id: "doc_1", name: "Dr. Sarah Johnson", speciality: "Cardiologist", photo_url: "https://images.unsplash.com/photo-1559839734-2b71f153678e?auto=format&fit=crop&w=800&q=80", created_at: new Date() },
    { id: "doc_2", name: "Dr. Michael Chen", speciality: "Pediatrician", photo_url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80", created_at: new Date() },
    { id: "doc_3", name: "Dr. Emily Rodriguez", speciality: "Neurologist", photo_url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80", created_at: new Date() }
  ]
};

// Load local data if exists
if (fs.existsSync(DATA_FILE)) {
  try {
    const savedData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    localData = { ...localData, ...savedData };
  } catch (e) {
    console.error("Error loading local data file");
  }
}

const saveLocalData = () => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(localData, null, 2));
};

// Mongoose Schemas
const AppointmentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  patient_id: String,
  service_type: String,
  price: Number,
  status: { type: String, default: 'pending' },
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
});

const DoctorSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  speciality: String,
  photo_url: String,
  created_at: { type: Date, default: Date.now }
});

const BlogSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  excerpt: String,
  content: String,
  image_url: String,
  created_at: { type: Date, default: Date.now }
});

const CareerSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  requirements: String,
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

const InquirySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  email: String,
  phone: String,
  message: String,
  created_at: { type: Date, default: Date.now }
});

const Appointment = mongoose.model("Appointment", AppointmentSchema);
const Blog = mongoose.model("Blog", BlogSchema);
const Career = mongoose.model("Career", CareerSchema);
const Inquiry = mongoose.model("Inquiry", InquirySchema);
const Doctor = mongoose.model("Doctor", DoctorSchema);

// Seed initial data
async function seedData() {
  try {
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      await Blog.insertMany([
        { id: "blog_1", title: "The Future of Home Healthcare in India", excerpt: "How technology is bridging the gap between hospitals and homes.", content: "Full content about home healthcare trends...", image_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" },
        { id: "blog_2", title: "Managing Chronic Conditions at Home", excerpt: "Tips for elderly care and long-term health management.", content: "Detailed guide on chronic care...", image_url: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80" },
        { id: "blog_3", title: "Why Home Visits are Better for Kids", excerpt: "Reducing anxiety and improving outcomes for pediatric patients.", content: "Pediatric home visit benefits...", image_url: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80" }
      ]);
      console.log("Seeded initial blogs");
    }

    const careerCount = await Career.countDocuments();
    if (careerCount === 0) {
      await Career.insertMany([
        { id: "career_1", title: "Registered Nurse (Home Care)", requirements: "3+ years experience, ICU background preferred, valid license." },
        { id: "career_2", title: "General Physician", requirements: "MBBS with 5+ years experience, passion for home health." }
      ]);
      console.log("Seeded initial careers");
    }

    const doctorCount = await Doctor.countDocuments();
    if (doctorCount === 0) {
      await Doctor.insertMany([
        { id: "doc_1", name: "Dr. Sarah Johnson", speciality: "Cardiologist", photo_url: "https://images.unsplash.com/photo-1559839734-2b71f153678e?auto=format&fit=crop&w=800&q=80" },
        { id: "doc_2", name: "Dr. Michael Chen", speciality: "Pediatrician", photo_url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80" },
        { id: "doc_3", name: "Dr. Emily Rodriguez", speciality: "Neurologist", photo_url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80" }
      ]);
      console.log("Seeded initial doctors");
    }
  } catch (err) {
    console.error("Error seeding data:", err);
  }
}

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    }
  });
  const PORT = 3000;

  // Connect to MongoDB with Fallback
  let isUsingMongoDB = false;
  try {
    console.log("Attempting to connect to MongoDB...");
    // Increased timeout and forced IPv4 to help with DNS resolution issues
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000, // 10 seconds
      family: 4, // Force IPv4
    });
    console.log("✅ Connected to MongoDB successfully");
    isUsingMongoDB = true;
    await seedData();
  } catch (err) {
    console.warn("⚠️ MongoDB Connection Failed. Switching to Local Demo Mode.");
    if (err instanceof Error) {
      console.warn("Error Name:", err.name);
      console.warn("Error Message:", err.message);
      if (err.message.includes('ECONNREFUSED')) {
        console.warn("💡 Tip: This looks like a DNS or Network issue. Check your internet connection or IP whitelist in MongoDB Atlas.");
      }
    }
    isUsingMongoDB = false;
  }

  app.use(express.json());

  // Doctor Routes
  app.get("/api/doctors", async (req, res) => {
    if (isUsingMongoDB) {
      const doctors = await Doctor.find().sort({ created_at: -1 });
      return res.json(doctors);
    }
    res.json(localData.doctors || []);
  });

  app.post("/api/doctors", async (req, res) => {
    const { id, name, speciality, photo_url } = req.body;
    if (isUsingMongoDB) {
      const doctor = new Doctor({ id, name, speciality, photo_url });
      await doctor.save();
    } else {
      if (!localData.doctors) localData.doctors = [];
      localData.doctors.push({ id, name, speciality, photo_url, created_at: new Date() });
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.delete("/api/doctors/:id", async (req, res) => {
    if (isUsingMongoDB) {
      await Doctor.deleteOne({ id: req.params.id });
    } else {
      if (localData.doctors) {
        localData.doctors = localData.doctors.filter((d: any) => d.id !== req.params.id);
        saveLocalData();
      }
    }
    res.json({ success: true });
  });

  // API Routes
  app.get("/api/blogs", async (req, res) => {
    if (isUsingMongoDB) {
      const blogs = await Blog.find().sort({ created_at: -1 });
      return res.json(blogs);
    }
    res.json(localData.blogs.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
  });

  app.post("/api/blogs", async (req, res) => {
    const { id, title, excerpt, content, image_url } = req.body;
    if (isUsingMongoDB) {
      const blog = new Blog({ id, title, excerpt, content, image_url });
      await blog.save();
    } else {
      localData.blogs.push({ id, title, excerpt, content, image_url, created_at: new Date() });
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.delete("/api/blogs/:id", async (req, res) => {
    if (isUsingMongoDB) {
      await Blog.deleteOne({ id: req.params.id });
    } else {
      localData.blogs = localData.blogs.filter((b: any) => b.id !== req.params.id);
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.get("/api/careers", async (req, res) => {
    if (isUsingMongoDB) {
      const careers = await Career.find({ is_active: true });
      return res.json(careers);
    }
    res.json(localData.careers.filter((c: any) => c.is_active));
  });

  app.post("/api/careers", async (req, res) => {
    const { id, title, requirements } = req.body;
    if (isUsingMongoDB) {
      const career = new Career({ id, title, requirements });
      await career.save();
    } else {
      localData.careers.push({ id, title, requirements, is_active: true, created_at: new Date() });
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.delete("/api/careers/:id", async (req, res) => {
    if (isUsingMongoDB) {
      await Career.deleteOne({ id: req.params.id });
    } else {
      localData.careers = localData.careers.filter((c: any) => c.id !== req.params.id);
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.post("/api/inquiries", async (req, res) => {
    const { id, name, email, phone, message } = req.body;
    if (isUsingMongoDB) {
      const inquiry = new Inquiry({ id, name, email, phone, message });
      await inquiry.save();
    } else {
      localData.inquiries.push({ id, name, email, phone, message, created_at: new Date() });
      saveLocalData();
    }
    res.json({ success: true });
  });

  app.get("/api/admin/inquiries", async (req, res) => {
    if (isUsingMongoDB) {
      const inquiries = await Inquiry.find().sort({ created_at: -1 });
      return res.json(inquiries);
    }
    res.json(localData.inquiries.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
  });

  app.get("/api/admin/bookings", async (req, res) => {
    if (isUsingMongoDB) {
      const bookings = await Appointment.find().sort({ created_at: -1 });
      await Appointment.updateMany({ is_new: true }, { is_new: false });
      return res.json(bookings);
    }
    const bookings = localData.appointments.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    localData.appointments.forEach((b: any) => b.is_new = false);
    saveLocalData();
    res.json(bookings);
  });

  app.post("/api/bookings", async (req, res) => {
    const { id, patient_id, service_type, price, patient_name, patient_email, patient_phone, patient_address, scheduled_at } = req.body;
    if (isUsingMongoDB) {
      const appointment = new Appointment({
        id, patient_id, service_type, price, patient_name, patient_email, patient_phone, patient_address, scheduled_at
      });
      await appointment.save();
    } else {
      localData.appointments.push({
        id, patient_id, service_type, price, patient_name, patient_email, patient_phone, patient_address, scheduled_at,
        status: 'pending', is_new: true, created_at: new Date()
      });
      saveLocalData();
    }
    
    // Notify Admin
    io.to("admin_room").emit("notification", {
      type: "new_booking",
      title: "New Booking Received!",
      message: `A new ${service_type} visit requested by ${patient_name}.`,
      data: { id }
    });

    res.json({ success: true });
  });

  app.get("/api/my-bookings/:patient_id", async (req, res) => {
    if (isUsingMongoDB) {
      const bookings = await Appointment.find({ patient_id: req.params.patient_id }).sort({ created_at: -1 });
      return res.json(bookings);
    }
    res.json(localData.appointments.filter((b: any) => b.patient_id === req.params.patient_id).sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
  });

  app.post("/api/admin/assign-doctor", async (req, res) => {
    const { id, name, contact, eta } = req.body;
    let appointment;

    if (isUsingMongoDB) {
      appointment = await Appointment.findOneAndUpdate(
        { id },
        { status: 'assigned', doctor_name: name, doctor_contact: contact, doctor_eta: eta },
        { new: true }
      );
    } else {
      const idx = localData.appointments.findIndex((b: any) => b.id === id);
      if (idx !== -1) {
        localData.appointments[idx] = { ...localData.appointments[idx], status: 'assigned', doctor_name: name, doctor_contact: contact, doctor_eta: eta };
        appointment = localData.appointments[idx];
        saveLocalData();
      }
    }
    
    if (appointment) {
      // Notify User
      io.to(appointment.patient_id).emit("notification", {
        type: "doctor_assigned",
        title: "Doctor Assigned!",
        message: `${name} has been assigned to your visit. ETA: ${eta}.`,
        data: { id }
      });
    }

    res.json({ success: true });
  });

  app.post("/api/admin/mark-arrived", async (req, res) => {
    const { id } = req.body;
    let appointment;

    if (isUsingMongoDB) {
      appointment = await Appointment.findOneAndUpdate(
        { id },
        { status: 'arrived' },
        { new: true }
      );
    } else {
      const idx = localData.appointments.findIndex((b: any) => b.id === id);
      if (idx !== -1) {
        localData.appointments[idx].status = 'arrived';
        appointment = localData.appointments[idx];
        saveLocalData();
      }
    }

    if (appointment) {
      io.to(appointment.patient_id).emit("notification", {
        type: "doctor_arrived",
        title: "Doctor Arrived!",
        message: `Your doctor ${appointment.doctor_name} has arrived at your location.`,
        data: { id }
      });
    }
    res.json({ success: true });
  });

  app.post("/api/admin/complete-booking", async (req, res) => {
    const { id } = req.body;
    if (isUsingMongoDB) {
      await Appointment.updateOne({ id }, { status: 'completed' });
    } else {
      const idx = localData.appointments.findIndex((b: any) => b.id === id);
      if (idx !== -1) {
        localData.appointments[idx].status = 'completed';
        saveLocalData();
      }
    }
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
