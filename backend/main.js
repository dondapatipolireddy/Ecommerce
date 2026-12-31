import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import { PORT, url } from "./env"
import { Login, Register, Authenticate } from "./services/authentication.js"
import rcart from "./routes/rcart.js"
import ruser from "./routes/ruser.js"
import { rCategory, rproductitemsSchema, rProduct } from "./routes/rproduct.js"
import rOrder from "./routes/rorder.js"
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

mongoose
  .connect(url)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB", err))

// Auth
app.post("/api/Login", Login)
app.post("/api/Register", Register)

// Routes
app.use("/api/users", ruser)
app.use("/api/Addproduct", rProduct)
app.use("/api/products", rproductitemsSchema)
app.use("/api/Category", rCategory)
app.use("/api/Cart", Authenticate, rcart)
app.use("/api/Order", Authenticate, rOrder)

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`)
})