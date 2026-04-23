const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
//const e = require("cors")
const path = require("path")

const app = express()

const _dirname = path.resolve();

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "https://interview-prep-ai-1-8x3x.onrender.com",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use(express.static(path.join(_dirname, "/Frontend/dist")));
app.get('*',(_,res)=>{
    res.sendFile(path.resolve(_dirname,"Frontend", "dist", "index.html"));
});


module.exports = app