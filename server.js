import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./Database/db.config.js";
import router from "./Routers/movieRouters.js";

//dotenv Configuration
dotenv.config();

//server initialization
const app = express();

//default middleware
app.use(express.json());

//3rd party middleware
app.use(cors());

//calling connectDB
connectDB();

//default route
app.get("/", (req, res) => {
  res
    .status(200)
    .send("Welcome to Backend , this server is belong to Movie App");
});

//custom route
app.use("/api/movies", router);

//getting port
const port = process.env.PORT || 5000;

//Starting the  server
app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});
