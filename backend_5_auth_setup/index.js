import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ limit: "10kb" }));

// Config
const PORT = process.env.PORT || 6000;
const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://pritamcodeservir_db_user:HC3RwbsFH9zCaNro@plantseelingproject.cgru8ib.mongodb.net/plantdatabase";

// --------- MongoDB connection ----------
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// --------- User schema ----------
const userSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, required: true, lowercase: true, trim: true },
    displayName: { type: String, required: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// --------- Helpers ----------
function normalizeUsername(u) {
  return typeof u === "string" ? u.trim().toLowerCase() : u;
}

// --------- SIGNUP ----------
app.post("/signup", async (req, res) => {
  try {
    console.log("📩 Signup request received:", req.body);

    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Username and password required" });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

    const uname = normalizeUsername(username);
    const existingUser = await User.findOne({ username: uname });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username: uname,
      displayName: username.trim(),
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: { username: newUser.username, displayName: newUser.displayName },
    });
  } catch (error) {
    console.error("❌ Signup error:", error);
    return res.status(500).json({ message: "Signup failed", error: error.message });
  }
});

// --------- LOGIN ----------
app.post("/login", async (req, res) => {
  try {
    console.log("📩 Login request received:", req.body);

    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Username and password required" });

    const uname = normalizeUsername(username);
    const user = await User.findOne({ username: uname });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ username: user.username, id: user._id }, JWT_SECRET, { expiresIn: "1h" });
    return res.json({ message: "Login successful", token });
  } catch (error) {
    console.error("❌ Login error:", error);
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// --------- AUTH MIDDLEWARE ----------
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  let token = authHeader;
  if (typeof token === "string" && token.toLowerCase().startsWith("bearer ")) {
    token = token.slice(7).trim();
  }
  if (!token) return res.status(401).json({ message: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("❌ JWT Verification Failed:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

// --------- PROTECTED ROUTE ----------
app.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findOne({ username: req.user.username }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json({ message: "Welcome to your profile", user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error fetching profile" });
  }
});

// --------- ROOT ----------
app.get("/", (req, res) => res.send("🚀 API is running. Use /signup, /login, /profile"));

// --------- START SERVER ----------
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
