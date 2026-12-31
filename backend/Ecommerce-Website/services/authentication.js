import jwt from 'jsonwebtoken'
import user1 from '../models/user.js'
import SECRET_KEY from '../env'
import Admins from '../models/admin.js'
import bcrypt from 'bcrypt'

export const Register = async (req, res) => {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
        return res.status(400).send({ message: "Please provide username, email, and password" });
    }

    try {
        const existingUser = await user1.findOne({ email });
        if (existingUser) {
            return res.status(409).send({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userData = new user1({ userName, email, password: hashedPassword });
        await userData.save();

        return res.status(201).send({
            message: "User created successfully",
            user: {
                id: userData._id,
                userName: userData.userName,
                email: userData.email
            }
        });
    } catch (error) {
        return res.status(500).send({ message: "Internal server error", error: error.message });
    }
};

export const Login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send({ message: "Email and password are required" });
    }

    try {
        const adminUser = await Admins.findOne({ email });
        if (adminUser) {
            const isMatch = await bcrypt.compare(password, adminUser.password);
            if (!isMatch) {
                return res.status(401).send({ message: "Incorrect email or password" });
            }

            const token = jwt.sign({ id: adminUser._id, email: adminUser.email, role: "admin" }, SECRET_KEY, { expiresIn: "1h" });
            return res.status(200).send({ message: "Login successful", token });
        }

        const user = await user1.findOne({ email });
        if (!user) {
            return res.status(404).send({ message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).send({ message: "Incorrect email or password" });
        }

        const token = jwt.sign({ id: user._id, email: user.email, role: "user" }, SECRET_KEY, { expiresIn: "1h" });
        return res.status(200).send({ message: "Login successful", token });
    } catch (error) {
        return res.status(500).send({ message: "Internal server error", error: error.message });
    }
};

export const Authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        req.User = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token", error });
    }
};

export const AdminOnly = async (req, res, next) => {
    if (req.user?.role !== "admin") {
        return res.status(403).send({ message: "Access denied. Admin only." });
    }
    next();
};