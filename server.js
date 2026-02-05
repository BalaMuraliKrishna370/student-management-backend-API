const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");


const app = express();

app.use(cors());
app.use(express.json());



connectDB();


app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
