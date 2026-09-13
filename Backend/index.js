require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoute = require("./routes/AuthRoute.js");
const shopkeeperModel = require("./models/ShopkeeperModel.js");
const MarketItemModel = require("./models/MarketItemModel.js");
const cookieParser = require("cookie-parser");


const app = express();

const PORT = process.env.PORT || 8000;
const url = process.env.MONGO_URL;


const allowedOrigin = [
    "http://localhost:5173",
    "https://market-price-checker-omega.vercel.app",
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigin.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

app.use("/", authRoute);

app.listen(PORT, async () => {
    console.log("server is listing");
    const connectionDB = await mongoose.connect(url);
    console.log("connected to database");
});