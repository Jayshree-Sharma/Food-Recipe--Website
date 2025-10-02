const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Connection Error:', err));

app.use('/api', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


// // backend/index.js
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const app = express();

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Connect to MongoDB Compass
// mongoose.connect("mongodb://127.0.0.1:27017/foodrecipeog", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("✅ MongoDB Connected"))
// .catch((err) => console.error("❌ MongoDB Error:", err));

// // Dynamic model function for per-user collection
// const getOrderModelForUser = (email) => {
//   const sanitizedEmail = email.replace(/[^a-zA-Z0-9]/g, "_");
//   const collectionName = `orders_${sanitizedEmail}`;
//   const schema = new mongoose.Schema({
//     dishName: String,
//     price: Number,
//     email: String,
//     date: {
//       type: Date,
//       default: Date.now
//     },
//   });
//   return mongoose.model(collectionName, schema, collectionName);
// };

// // Route: Place order
// app.post("/api/orders", async (req, res) => {
//   const { dishName, price, email } = req.body;

//   if (!dishName || !price || !email) {
//     return res.status(400).json({ message: "All fields are required." });
//   }

//   try {
//     const OrderModel = getOrderModelForUser(email);
//     const newOrder = new OrderModel({ dishName, price, email });
//     await newOrder.save();
//     res.status(201).json({ message: "Order placed successfully." });
//   } catch (err) {
//     console.error("Order error:", err);
//     res.status(500).json({ message: "Server error while placing order." });
//   }
// });

// // Start server
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });
