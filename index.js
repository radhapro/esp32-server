 // ================== YEH POORA SAHI CODE HAI ==================
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('MongoDB se jud gaye!');
})
.catch((err) => {
    console.log('MongoDB se judne me error:', err);
});

const tempSchema = new mongoose.Schema({
    temperature: {
        type: Number,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const TempData = mongoose.model('TempData', tempSchema);

// Data Lene ka raasta (/data)
app.post('/data', async (req, res) => {
    try {
        const { temperature } = req.body;
        if (temperature === undefined) {
            return res.status(400).send('Error: Temperature data nahi mila.');
        }
        console.log(`Data mila: Temperature = ${temperature}`);
        const newData = new TempData({ temperature: temperature });
        await newData.save();
        console.log('Data database me save ho gaya!');
        res.status(201).send('Data successfully save ho gaya!');
    } catch (error) {
        console.log('Data save karne me error:', error);
        res.status(500).send('Server me kuch error aa gaya.');
    }
});

// Data Dene ka raasta (/latest)
app.get('/latest', async (req, res) => {
    try {
        const latestData = await TempData.findOne().sort({ timestamp: -1 });
        if (latestData) {
            res.status(200).json(latestData);
        } else {
            res.status(404).send('Abhi koi data nahi hai.');
        }
    } catch (error) {
        console.log('Data lene me error:', error);
        res.status(500).send('Server me kuch error aa gaya.');
    }
});

app.listen(PORT, () => {
    console.log(`Server port ${PORT} par chalu ho gaya hai...`);
});