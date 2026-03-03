require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");

const bookingRoutes = require("./Routes/bookingRoutes"); // adjust path
const hubspotRoutes = require("./Routes/hubspotRoutes");

const router = require("./Routes/router"); // other routes


require("./db/conn");

const app = express();

// 1️⃣ Enable CORS BEFORE routes
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'], // your frontend
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true, // if sending cookies
}));

// 2️⃣ Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3️⃣ Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 4️⃣ Mount routes
app.use("/booking", bookingRoutes); // booking routes
app.use("/api/hubspot", hubspotRoutes);
app.get("/api/test", (req, res) => res.send("Server is working!"));

app.use(router); // other routes

const PORT = 5005;

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});










// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const app = express();

// const corsOptions = {
//   origin: ["http://localhost:3001", "https://globaltourmanager.com"],
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   credentials: true
// };

// app.use(cors(corsOptions));
// app.use(express.json());

// // DB connection
// require("./db/conn");

// // Mount routes on /backend
// const router = require("./Routes/router");
// app.use("/backend", router);

// // Dynamic port
// const PORT = process.env.PORT || 5005;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });




// require("dotenv").config();
// const express = require("express");

// const app = express();

// require("./db/conn");

// const cors = require("cors");

// const router = require("./Routes/router");

// const PORT = 5005;

// // Setup CORS options to allow localhost:3000 and your server IP
// const corsOptions = {
//   origin: ['http://localhost:3000', 'http://194.76.26.223'],
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true, // if you use cookies or auth headers
// };

// app.use(cors(corsOptions));

// // Explicitly handle OPTIONS preflight requests for all routes
// app.options('*', cors(corsOptions));

// app.use(express.json());
// app.use(router);

// app.listen(PORT, () => {
//   console.log(`server starts at port ${PORT}`);
// });
