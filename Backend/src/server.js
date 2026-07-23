import express from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import {clerkMiddleware} from  "@clerk/express"

import { connectDB } from "./lib/db.js"
import userRoute from "./routes/userRoute.js"
import adminRoute from "./routes/adminRoute.js"
import authRoute from "./routes/authRoute.js"
import songRoute from "./routes/songRoute.js"
import albumRoute from "./routes/albumRoute.js"
import statRoute from "./routes/statRoute.js"


dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cors())
app.use(clerkMiddleware)

app.use("/api/users", userRoute)
app.use("/api/admin", adminRoute)
app.use("/api/auth", authRoute)
app.use("/api/songs", songRoute)
app.use("/api/albums", albumRoute)
app.use("/api/stats", statRoute)

app.listen(PORT, ()=>{
    console.log("server is running at port " + PORT)
    connectDB()
})