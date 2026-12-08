
const express = require("express");
const cors = require("cors");
const path = require("path");

require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "API is working!"
    });
});

// Lost Items API
app.use(
    "/api/lost-items",
    require("./routes/lostRoutes")
);

// Found Items API
app.use(
    "/api/found-items",
    require("./routes/foundRoutes")
);

// Lost and Found Matching API
app.use(
    "/api/matches",
    require("./routes/matchRoutes")
);

// Frontend
app.use(express.static(path.join(__dirname, "public")));

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log("================================");
    console.log("CampusFind Server Started!");
    console.log("Server: http://localhost:5000");
    console.log("================================");
});
