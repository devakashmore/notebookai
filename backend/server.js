import "dotenv/config";
import express, { json, urlencoded } from "express";
import cors from "cors"
import helmet from "helmet"
import { connectDB } from "./config/db.js"
import AuthRoutes from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"


connectDB()
const app = express();
const PORT = process.env.PORT || 3000

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(helmet());
app.use(express.json({
    limit: "16kb"
}));
app.use(cookieParser())
app.use(express.urlencoded({
    extended: true
}))


// register user

app.use("/api/v1/auth", AuthRoutes);

// health-cheack
app.get("/health-cheack", function (req, res) {

    return res.status(201).json(
        {
            meassage: "health cheack normal",
            success: true
        }
    )

})


app.listen(PORT, function () {
    console.log(`app listen on port:${PORT}`)
})