require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const userRoutes = require("./src/routes/userRoutes");
const productRoutes = require("./src/routes/productRoutes");
const db = require("./src/config/db");

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());

// ROUTES
app.get("/", (req, res) => res.send("Backend running ✅"));
app.use("/auth", userRoutes);
app.use("/products", productRoutes);

// START SERVER WHEN DB CONNECTED
db.connect()
  .then(() => {
    console.log("✅ PostgreSQL connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server ready at http://localhost:${process.env.PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ DB error", err);
    process.exit(1);
  });
