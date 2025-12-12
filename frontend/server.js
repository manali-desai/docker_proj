const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const path = require("path");

const app = express();

// Parse form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static HTML from views folder
app.use(express.static(path.join(__dirname, "views")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/index.html"));
});

// Handle form submission and forward to Flask backend
app.post("/submit", async (req, res) => {
    try {
       const response = await axios.post("http://backend:8000/submit", req.body);

        res.send(response.data.message);
    } catch (error) {
        res.send("Error sending data to Flask backend");
    }
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Frontend running at http://0.0.0.0:3000");

});
