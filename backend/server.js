import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import urlRoutes from "./routes/urlRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import shortUrlRoutes from "./routes/shortUrlRoute.js";
import { connectDB } from "./config/db.js";
import cors from "cors";

dotenv.config();

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173"
].filter(Boolean);

app.use(helmet());
app.use(
    cors({
        origin(origin, callback) {
            // Allow requests with no origin (e.g., Postman, curl, server-to-server)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true
    })
);

app.use(express.json());

app.use("/", shortUrlRoutes);
app.use("/api/urls", urlRoutes);
app.use("/api/auth", authRoutes);

// Centralized error handler
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err.message);
    const status = err.message === "Not allowed by CORS" ? 403 : 500;
    res.status(status).json({
        message: err.message === "Not allowed by CORS"
            ? "Origin not allowed by CORS"
            : "Internal server error"
    });
});

connectDB();

export default app;