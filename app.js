import "dotenv/config";
import express from "express";
import { engine } from "express-handlebars";
import path from "path";
const app = express();
import session from "express-session";
import MongoStore from "connect-mongo";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/auth.js";
import postRoutes from "./routes/postRoutes.js";
import methodOverride from "method-override";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import connectDB from "./config/db.js";
connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.engine(
"hbs",
engine({
extname: ".hbs",
defaultLayout: "main"
    })
);

app.set("view engine", "hbs");

app.get("/", (req, res) => {
res.render("home");
});

app.use(
session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI
        })
    })
);

app.use("/auth", authRoutes);

app.get("/dashboard", authMiddleware, (req, res) => {
res.render("dashboard", {
user: req.session.user
    });
});

app.use("/posts", postRoutes);

app.use(methodOverride("_method"));

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});