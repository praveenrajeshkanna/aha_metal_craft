const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// Serve static files (index.html, about-us.html, assets/ etc.)
app.use(express.static(path.join(__dirname)));

// This endpoint receives your customer inquiries
app.post('/inquiry', (req, res) => {
    const { name, phone, message } = req.body;
    
    console.log("--- New Inquiry Received ---");
    console.log(`Customer: ${name}`);
    console.log(`Phone: ${phone}`);
    console.log(`Requirement: ${message}`);
    
    // In a real app, you would save this to MongoDB or send an Email/SMS here
    res.status(200).send({ status: 'Success', message: 'Inquiry saved' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`AHA Metal Craft Backend running on http://localhost:${PORT}`);
});