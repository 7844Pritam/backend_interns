import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middlewares
app.use(helmet());                    // basic security headers
app.use(cors());                      // allow requests (adjust options in production)
app.use(morgan("dev"));               // request logging
app.use(express.json({ limit: "10kb" })); // parse JSON body

// Config
const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";
const PORT = process.env.PORT || 6000;

// Simple in-memory DB for demo
const users = [];

// --------- Helpers ----------
function normalizeUsername(u) {
  return typeof u === "string" ? u.trim().toLowerCase() : u;
}

// --------- SIGNUP (public) ----------
app.post("/signup", async (req, res) => {
  try {
    console.log("📩 Signup request received:", req.body);

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    if (typeof password !== "string" || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be a string and at least 6 characters" });
    }

    const uname = normalizeUsername(username);
    const existingUser = users.find((u) => u.username === uname);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { username: uname, displayName: username.trim(), password: hashedPassword };
    users.push(newUser);

    return res.status(201).json({
      message: "User registered successfully",
      user: { username: newUser.username, displayName: newUser.displayName },
    });
  } catch (error) {
    console.error("❌ Signup error:", error);
    return res.status(500).json({ message: "Signup failed", error: error.message });
  }
});

// --------- LOGIN (public) ----------
app.post("/login", async (req, res) => {
  try {
    console.log("📩 Login request received:", req.body);

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    const uname = normalizeUsername(username);
    const user = users.find((u) => u.username === uname);
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: "1h" });
    return res.json({ message: "Login successful", token });
  } catch (error) {
    console.error("❌ Login error:", error);
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// --------- AUTH MIDDLEWARE ----------
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"] || req.headers["Authorization"];
  console.log("🔑 Incoming Auth Header:", authHeader);

  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  // Support "Bearer <token>" (case-insensitive) or raw token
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
app.get("/profile", authMiddleware, (req, res) => {
  return res.json({ message: "Welcome to your profile", user: req.user });
});

// --------- OPTIONAL: debug route (comment out in prod) ----------
app.get("/__debug_users", (req, res) => {
  // Shows only usernames/display names, not passwords
  return res.json(users.map((u) => ({ username: u.username, displayName: u.displayName })));
});

// --------- ROOT ----------
app.get("/", (req, res) => res.send("🚀 API is running. Use /signup, /login, /profile"));

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
