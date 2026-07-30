const express = require('express');
const router = express.Router();
const { generateSuggestion } = require('../controllers/aiController');

router.post('/suggest', generateSuggestion);

module.exports = router;
