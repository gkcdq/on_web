    const express = require("express");
    const cors = require("cors");
    const app = express();
    const PORT = 3000;

    // Configuration CORS
    app.use(
        cors({
            origin: "http://localhost:5173",
        })
    );

    app.get("/", (req, res) => {
        res.send("Node server respond\n");
    });

    // Correction de la route API
    app.get("/api/hello", (req, res) => {
        res.json({ message: "Node server API" });
    });

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });