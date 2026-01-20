const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const port = 3000;


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


const products = [
    {
        id: "x500",
        name: "Elite Strike X-500",
        price: 63.99,

        img: "images/elitestrike.jpeg"
    },
    {
        id: "pro",
        name: "Tactical Blaster Pro",
        price: 39.99,

        img: "images/tacticalpro.jpeg"
    },
    {
        id: "ammo1",
        name: "Foam Dart Pack (50)",
        price: 15.99,

        img: "images/dart 50.jpeg"
    },
    {
        id: "ammo2",
        name: "Mega Dart Pack (100)",
        price: 23.99,

        img: "images/dart 100.jpeg"
    },
    {
        id: "pistol",
        name: "Rapid Fire Pistol",
        price: 27.99,

        img: "images/rapidfirepistol.jpeg"
    },
    {
        id: "bundle",
        name: "Ultimate Arsenal Bundle",
        price: 99,

        img: "images/bundle.jpeg"
    }
];




app.get('/api/products', (req, res) => {
    res.json(products);
});


app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

app.post('/api/checkout', (req, res) => {
    const orderData = req.body;
    console.log('Received Order:', orderData);


    res.json({
        message: 'Order received successfully!',
        orderId: Math.floor(Math.random() * 10000)
    });
});


app.post('/api/contact', (req, res) => {
    const contactData = req.body;
    console.log('Received Message:', contactData);
    res.json({ message: 'Message sent!' });
});


app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
