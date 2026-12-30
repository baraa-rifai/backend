import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./src/config/db.js";
import categoryRoutes from "./src/routes/categories.Routes.js";
import bodyParser from "body-parser";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

connectDB();

app.get("/health", (req, res) => {
    res.send("sewar");
});

app.use("/api", categoryRoutes);

const port = process.env.PORT;

app.listen(port, () => {
    console.log("The Server is Connection on port:", port);
});