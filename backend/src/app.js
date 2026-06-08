const express = require('express');
const app = express();
const cors = require('cors');

const issuesGetRoutes = require("./routers/issuesGetRoutes");
const issuesOtherRoutes = require("./routers/issuesOtherRoutes");
const authRoutes = require("./routers/authRoutes");
const lookupRoutes = require("./routers/lookupRoutes");



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/auth", authRoutes);
app.use("/api", issuesGetRoutes);
app.use("/api", issuesOtherRoutes);
app.use("/api/lookups", lookupRoutes);



module.exports = app;




