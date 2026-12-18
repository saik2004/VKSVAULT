require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || true }));
app.use(express.json());

app.set("trust proxy", 1);
app.use("/api", require("./middleware/pin"));


app.use("/api/accounts", require("./Routes/accounts"));
app.use("/api/transactions", require("./Routes/transactions"));

app.get("/", (req, res) => res.send("API running"));

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB connected");
  }).catch((err) => console.error("DB connection failed:", err.message));

app.listen(PORT, () => console.log(`Server on port ${PORT}`));
