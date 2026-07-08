const express = require('express')
const authRoutes = require('./routes/auth.routes')
const cookieParser = require("cookie-parser")
const postRoutes = require("./routes/post.routes")

const app = express()
app.use(express.json())
//middleware used in app.js not router files
app.use(cookieParser());
// middleware for server to access cookie

/* POST /api/auth/register*/
app.use("/api/auth", authRoutes)
//to access apis created using auth.router we use '/api' prefix to sepearte frontend routes with backend routes 
app.use("/api/posts", postRoutes)
//
module.exports = app