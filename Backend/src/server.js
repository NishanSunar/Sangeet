import express from "express"
import path from "path"
import { fileURLToPath } from "url";
import cors from 'cors'
import dotenv from 'dotenv'
import {clerkMiddleware} from  "@clerk/express"
import fileUpload from "express-fileupload"

import { connectDB } from "./lib/db.js"
import userRoute from "./routes/userRoute.js"
import adminRoute from "./routes/adminRoute.js"
import authRoute from "./routes/authRoute.js"
import songRoute from "./routes/songRoute.js"
import albumRoute from "./routes/albumRoute.js"
import statRoute from "./routes/statRoute.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cors())
app.use(clerkMiddleware)
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: path.join(__dirname, "tmp"),
    createParentPath: true,
    limits:{
        fileSize: 10 *1024 * 1024 //max file size 10MB
    }
}))

app.use("/api/users", userRoute)
app.use("/api/admin", adminRoute)
app.use("/api/auth", authRoute)
app.use("/api/songs", songRoute)
app.use("/api/albums", albumRoute)
app.use("/api/stats", statRoute)

//error handler
app.use((err, req, res, next) =>{
    res.status(500).json({message: process.env.NODE_ENV === 'production'? "Internal Server Error": err.message})
})

app.listen(PORT, ()=>{
    console.log("server is running at port " + PORT)
    connectDB()
})