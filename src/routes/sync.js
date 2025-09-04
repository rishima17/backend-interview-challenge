const express = require('express');
const { SyncService } = require('../services/syncService.js');

const router = express.Router();

// Trigger sync
router.post('/', async (req, res, next) => {
  try {
    await SyncService.processSync();
    res.json({ message: 'Sync completed' });
  } catch (err) {
    next(err);
  }
});

// Check sync status (stub example)
router.get('/status', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = router;
