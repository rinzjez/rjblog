import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const registerPage = (req, res) => {
    res.render("register");
}

export const resgisterPost = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        req.session.user = user;
        res.redirect("/dashboard");
    } catch (error) {
        console.log(error);
    }
}

export const loginPage = (req, res) => {
    res.render("login");
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.send("Invalid credentials");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.send("Invalid credentials");
        }
        req.session.user = user;
        res.redirect("/dashboard");
    } catch (error) {
        console.log(error);
    }
}

export const dashboard = (req, res) => {
    res.render("dashboard", {
        user: req.session.user
    });
}