
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

require("dotenv").config();
const nodemailer = require("nodemailer");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "data", "messages.json");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
// Create messages.json automatically
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
}

// ============================
// Home Route
// ============================
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

// ============================
// Save Contact Form
// ============================
app.post("/contact", async (req, res) => {
    try {

        const { name, email, phone, message } = req.body;

        let messages = JSON.parse(fs.readFileSync(filePath));

        const newMessage = {
            id: Date.now(),
            name,
            email,
            phone,
            message,
            date: new Date().toISOString()
        };

        messages.push(newMessage);

        fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));

        // Send Email

        console.log("📧 Sending email...");
await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Receive email in your Gmail
    subject: "📩 New Contact Form Submission",

    html: `
        <h2>New Contact Message</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Phone:</strong> ${phone}</p>

        <p><strong>Message:</strong></p>

        <p>${message}</p>

        <hr>

        <small>Submitted on ${new Date().toLocaleString()}</small>
    `
});
    console.log("✅ Email sent successfully");

        res.status(200).json({
            success: true,
            message: "Message saved successfully!"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
});

// ============================
// Get Messages
// ============================
app.get("/messages", (req, res) => {

    try {

        const messages = JSON.parse(fs.readFileSync(filePath));

        res.status(200).json(messages);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ============================
// Delete Message
// ============================
app.delete("/messages/:id", (req, res) => {

    try {

        const id = Number(req.params.id);

        let messages = JSON.parse(fs.readFileSync(filePath));

        messages = messages.filter(msg => msg.id !== id);

        fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));

        res.status(200).json({
            success: true,
            message: "Message deleted successfully!"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});