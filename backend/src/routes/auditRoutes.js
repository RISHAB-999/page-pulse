const express = require('express');
const AuditController = require('../controllers/auditController');

const router = express.Router();

// Health check endpoint
router.get('/health', AuditController.healthCheck);

// Main audit endpoint
router.post('/audit', AuditController.auditUrl);

module.exports = router;
