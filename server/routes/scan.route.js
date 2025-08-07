import express from 'express';
import {
  recordScan,
  getTotalScans,
  getUniqueUsers,
  getCampaignPerformance,
  getPerformanceByMarker
} from '../controllers/scanController.js';

const router = express.Router();

router.post('/', recordScan);

router.get('/total', getTotalScans);
router.get('/unique-users', getUniqueUsers);
router.get('/performance', getCampaignPerformance);

// New dynamic marker-specific analytics endpoint
router.get('/performance/:markerId', getPerformanceByMarker);

export default router;
