const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use((err, req, res, next) => {
    // Catch SyntaxError (invalid JSON) from body-parser
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error('Bad JSON:', err.message);
        return res.status(400).json({ success: false, message: "Invalid JSON format sent by browser" });
    }
    next();
});
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.use(express.static(path.join(__dirname))); // Serve static files from current directory


// MongoDB Connection
let isMongoConnected = false;
mongoose.connect('mongodb://127.0.0.1:27017/blastzone')
    .then(() => {
        console.log('Connected to MongoDB');
        isMongoConnected = true;
    })
    .catch(err => console.error('MongoDB connection error (Running in fallback mode):', err));

// Order Schema
const OrderSchema = new mongoose.Schema({
    customer: {
        name: String,
        email: String,
        address: String
    },
    cart: Array,
    createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', OrderSchema);

// Mock Database
const PRODUCTS = [
    {
        id: "x500",
        name: "Elite Strike X-500",
        price: 79.99,
        img: "images/elitestrike.jpeg"
    },
    {
        id: "pro",
        name: "Tactical Blaster Pro",
        price: 49.99,
        img: "images/tacticalpro.jpeg"
    },
    {
        id: "ammo1",
        name: "Foam Dart Pack (50)",
        price: 19.99,
        img: "images/dart 50.jpeg"
    },
    {
        id: "ammo2",
        name: "Mega Dart Pack (100)",
        price: 29.99,
        img: "images/dart 100.jpeg"
    },
    {
        id: "pistol",
        name: "Rapid Fire Pistol",
        price: 34.99,
        img: "images/rapidfirepistol.jpeg"
    },
    {
        id: "bundle",
        name: "Ultimate Arsenal Bundle",
        price: 129.99,
        img: "images/bundle.jpeg"
    }
];

// Routes
app.get('/api/products', (req, res) => {
    res.json(PRODUCTS);
});

app.get('/api/products/:id', (req, res) => {
    const product = PRODUCTS.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
});

app.post('/api/checkout', async (req, res) => {
    try {
        console.log("Processing Checkout...");
        const { cart, customer } = req.body;

        if (!cart || cart.length === 0) {
            return res.status(400).json({ success: false, message: "Cart is empty" });
        }
        if (!customer || !customer.name || !customer.email || !customer.address) {
            return res.status(400).json({ success: false, message: "Missing customer details" });
        }

        if (isMongoConnected) {
            const newOrder = new Order({
                customer,
                cart
            });
            await newOrder.save();
            console.log("Order saved to MongoDB:", newOrder._id);
        } else {
            console.warn("MongoDB not connected. Order processed in memory only (Fallback).");
        }

        res.json({ success: true, message: "Order placed successfully!" });

    } catch (error) {
        console.error("Critical Checkout Error:", error);
        res.status(500).json({ success: false, message: "Server error: " + error.message });
    }
});

// Fallback for SPA or default
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
