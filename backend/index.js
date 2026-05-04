    require('dotenv').config({path: '../.env'});

    const express = require("express");
    const cors = require("cors");
    const app = express();
    const PORT = process.env.BACK_PORT || 2999;
    const F_port = process.env.FRONT_PORT || 5172

    app.use(
        cors({
            origin: `http://localhost:${F_port}`,
        })
    );

    app.get("/", (req, res) => {
        res.send("Node server respond\n");
    });

    app.get("/api/hello", (req, res) => {
        res.json({ message: "Node server API" });
    });

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });