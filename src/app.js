const express = require("express");
const cors = require("cors");

const authRoutes = require("./modules/auth/auth.routes");
const fileRoutes = require("./modules/file/file.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);

module.exports = app;