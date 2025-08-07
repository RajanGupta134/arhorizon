import Scan from '../models/scan.js';

const getClientIp = (req) => req.headers['x-forwarded-for'] || req.connection.remoteAddress || '';

export const recordScan = async (req, res) => {
  try {
    const { timeSpent, markerId } = req.body;
    if (!markerId) return res.status(400).json({ success: false, error: 'markerId is required' });

    const ip = getClientIp(req);
    const userAgent = req.headers['user-agent'] || '';

    const scan = new Scan({ markerId, ip, userAgent, timeSpent });
    await scan.save();

    res.status(201).json({ success: true, message: 'Scan event recorded.' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getTotalScans = async (req, res) => {
  try {
    const totalScans = await Scan.countDocuments();
    res.json({ totalScans });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getUniqueUsers = async (req, res) => {
  try {
    const uniqueUsers = await Scan.distinct('ip');
    res.json({ uniqueUsers: uniqueUsers.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getCampaignPerformance = async (req, res) => {
  try {
    const totalScans = await Scan.countDocuments();
    const scans = await Scan.find();
    const avgTimeSpent = scans.length
      ? Math.round(scans.reduce((sum, scan) => sum + (scan.timeSpent || 0), 0) / scans.length)
      : 0;
    const uniqueUsers = await Scan.distinct('ip');

    res.json({
      totalScans,
      averageTimeSpent: avgTimeSpent,
      uniqueUsers: uniqueUsers.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// New: Get performance analytics filtered by a specific markerId
export const getPerformanceByMarker = async (req, res) => {
  try {
    const { markerId } = req.params;
    if (!markerId) return res.status(400).json({ success: false, error: 'markerId param is required' });

    const scans = await Scan.find({ markerId });
    const totalScans = scans.length;

    const avgTimeSpent = totalScans
      ? Math.round(scans.reduce((sum, scan) => sum + (scan.timeSpent || 0), 0) / totalScans)
      : 0;

    const uniqueUsers = new Set(scans.map(scan => scan.ip)).size;

    res.json({
      totalScans,
      averageTimeSpent: avgTimeSpent,
      uniqueUsers
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
