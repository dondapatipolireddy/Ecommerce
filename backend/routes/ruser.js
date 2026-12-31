import express from 'express'
import { Post, Put, Delete, Get, GetOne } from "../Controllers/content.js"
import user from "../models/user.js"
import { Authenticate } from "../services/authentication.js"

const ruser = express.Router()

ruser.post("/", Post(user))
ruser.get("/", Authenticate, Get(user))
ruser.get("/:id", Authenticate, GetOne(user))   // FIX: was missing from main.js routes, needed for username fetch
ruser.put("/:id", Authenticate, Put(user))
ruser.delete("/:id", Authenticate, Delete(user))

export default ruser