require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const postsRoutes = require("./routes/posts");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

app.use("/api/posts", postsRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));