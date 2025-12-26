const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("HoneyBill server running");
});

app.get("/version", (req, res) => {
    res.json({
        version: "1.0.1",
        zip: "HoneyBill_1.0.1.zip"
    });
});

app.get("/download", (req, res) => {
    res.download(path.join(__dirname, "HoneyBill_1.0.1.zip"));
});

app.post("/error", (req, res) => {
    console.log("APP ERROR:", req.body);
    res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server started on port", PORT);
});
