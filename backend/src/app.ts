import express from 'express';
import cors from 'cors';
import authRoutes from "./routes/authRoutes";
import rateRoutes from "./routes/rateRoutes";
import collectionRoutes from "./routes/collectionRoutes";
import designRoutes from "./routes/designRoutes";
import announcementRoutes from "./routes/announcementRoutes";
import galleryRoutes from "./routes/galleryRoutes";
import inquiryRoutes from "./routes/inquiryRoutes";
import uploadRoutes from "./routes/uploadRoutes";
import dashboardRoutes from "./routes/dashboardRoutes"; // ADDED: Mount Dashboard V2 Routing Core

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/rates", rateRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/designs", designRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/dashboard", dashboardRoutes); // ADDED: Register Master Analytics Pipeline

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Sri Lakhan Backend Running',
  });
});

export default app;