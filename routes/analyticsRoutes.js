const express = require('express');
const router = express.Router();
const Analytics = require('../models/Analytics');

// 1. Record an event (Call this from Frontend)
router.post('/track', async (req, res) => {
    try {
        const newEvent = new Analytics({ eventType: req.body.eventType });
        await newEvent.save();
        res.status(201).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Fetch stats based on timeframe
router.get('/stats/:timeframe', async (req, res) => {
    const { timeframe } = req.params;
    let startDate = new Date();

    if (timeframe === '24h') startDate.setHours(startDate.getHours() - 24);
    else if (timeframe === '48h') startDate.setHours(startDate.getHours() - 48);
    else if (timeframe === 'month') startDate.setMonth(startDate.getMonth() - 1);
    else if (timeframe === 'year') startDate.setFullYear(startDate.getFullYear() - 1);

    try {
        const stats = await Analytics.aggregate([
            { $match: { timestamp: { $gte: startDate } } },
            { 
                $group: { 
                    _id: "$eventType", 
                    count: { $sum: 1 } 
                } 
            }
        ]);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;