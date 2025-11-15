const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai.controller');

const generateContent = require('../services/ai.service');

router.post('/get-review', aiController.getReview);


module.exports = router;