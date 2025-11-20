const express = require('express');
const multer = require('multer');
const axios = require('axios'); // You'll need this for the alert trigger
const FormData = require('form-data');
const { v2: cloudinary } = require('cloudinary');
const passport = require('passport'); // For protecting routes
const fetch = require('node-fetch');
const router = express.Router();

// --- 1. THE FIX for "is not a constructor" ---
// Use .default to import ES Modules with require()
const Report = require('../models/Report').default; 
const Alert = require('../models/Alert').default; 
// ----------------------------------------------

// --- Cloudinary Config ---
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- Multer Setup ---
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// --- Cloudinary Upload Function ---
const uploadImageToCloud = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'flaunaflux_reports' },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result.secure_url); // Return the secure URL
      }
    );
    stream.end(fileBuffer);
  });
};


// === POST /api/reports/analyze ===
// (This route was correct, no changes needed)
router.post(
  '/analyze',
  passport.authenticate('jwt', { session: false }),
  upload.single('image'), 
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided.' });
    }
    const HF_TOKEN = process.env.HF_TOKEN;
    if (!HF_TOKEN) {
      return res.status(500).json({ message: 'HF_TOKEN is not configured.' });
    }
    try {
      const imageBuffer = req.file.buffer;
      const hfResponse = await fetch(
        "https://router.huggingface.co/hf-inference/models/microsoft/resnet-50",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${HF_TOKEN}`,
            "Content-Type": req.file.mimetype 
          },
          body: imageBuffer
        }
      );
      if (!hfResponse.ok) {
        throw new Error(`Hugging Face API error: ${hfResponse.statusText}`);
      }
      const result = await hfResponse.json();
      if (Array.isArray(result) && result.length > 0) {
        const topGuess = result[0].label;
        res.json({ species: topGuess });
      } else {
        throw new Error('AI model did not return a valid result.');
      }
    } catch (err) {
      console.error('Error calling Hugging Face model:', err.message);
      res.status(500).json({ message: 'Failed to analyze image.' });
    }
  }
);

// ========================================================
// === 2. THE FIX for "Headers Sent" Error ===
// --- This route's logic is now correct ---
// ========================================================
/**
 * @route   POST /api/reports/
 * @desc    Submit a new complete report (with image and data)
 * @access  Private
 */
router.post(
  '/',
  passport.authenticate('jwt', { session: false }),
  upload.single('image'), 
  async (req, res) => {
    // Single try...catch block for the whole operation
    try {
      const { reportType, species, notes, latitude, longitude, aiSuggestion } = req.body;
      
      if (!req.file) {
        return res.status(400).json({ message: 'Image is required.' });
      }

      // 1. Upload the image to Cloudinary FIRST
      const imageUrl = await uploadImageToCloud(req.file.buffer);

      // 2. Create new report object
      const newReport = new Report({
        reportType,
        species,
        notes,
        latitude,
        longitude,
        imageUrl, // The URL from Cloudinary
        aiSuggestion: aiSuggestion || null,
        userConfirmed: aiSuggestion ? species === aiSuggestion : null,
        user: req.user.id, // Attach the logged-in user's ID
      });

      // 3. Save the main REPORT to MongoDB
      const savedReport = await newReport.save();

      // 4. AFTER saving the report, trigger the alert
      // We put this in its own try...catch so it doesn't
      // fail the main request if the alert service is down.
      try {
        const location = {
          type: 'Point',
          coordinates: [longitude, latitude]
        };
        
        // Trigger the alert endpoint
        await axios.post('http://localhost:5000/api/alerts/trigger', {
           reportType,
           species,
           notes,
           location
        });

      } catch (alertErr) {
        // If the alert fails, just log it. Don't fail the main report.
        console.error('Failed to trigger alert after saving report:', alertErr.message);
      }

      // 5. Send the ONE and ONLY successful response
      res.status(201).json(savedReport);

    } catch (err) {
      // 6. Send the ONE and ONLY error response
      console.error('Error submitting report:', err);
      res.status(500).json({ message: 'Error submitting report.' });
    }
  }
);


// === GET /api/reports/ ===
// (This route was correct, no changes needed)
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find().populate('user', ['name', 'email']).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error('Error fetching reports:', err);
    res.status(500).json({ message: 'Error fetching reports.' });
  }
});

module.exports = router;