const express = require('express');
const router = express.Router();
const Record = require('../models/Record'); // Adjust path to models
const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const dotenv = require('dotenv');

// Load environment variables for this file
dotenv.config();

// --- Cloudinary Configuration ---
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error("Cloudinary environment variables are not set!");
} else {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

// --- Multer Storage ---
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'fauna-flux-sightings', // Folder name in Cloudinary
    allowed_formats: ['jpg', 'png', 'jpeg', 'mp4', 'mov'],
    resource_type: 'auto' // Automatically detect if it's an image or video
  },
});

const upload = multer({ storage: storage });

/**
 * @route   POST /log
 * @desc    Log a new incident/sighting
 * @access  Public (Base path is /api/records)
 */
router.post('/log', upload.single('image'), async (req, res) => {
  try {
    const {
      incidentType,
      species,
      incidentDate,
      latitude,
      longitude,
      number,
      severity,
      notes,
    } = req.body;

    // Check if file was uploaded
    let imageUrl = null;
    let imagePublicId = null;
    if (req.file) {
      imageUrl = req.file.path; // URL from Cloudinary
      imagePublicId = req.file.filename; // public_id from Cloudinary
    }

    // Create new record
    const newRecord = new Record({
      incidentType,
      species,
      incidentDate: new Date(incidentDate),
      location: { // Storing as GeoJSON Point
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)]
      },
      number: parseInt(number, 10),
      severity,
      notes,
      imageUrl,
      imagePublicId,
      // 'user' field can be added here if you have auth
      // user: req.user.id 
    });

    // Save to database
    const savedRecord = await newRecord.save();

    res.status(201).json(savedRecord);

  } catch (error) {
    console.error('Error in /api/records/log:', error);
    res.status(500).json({ message: 'Server error while logging record.', error: error.message });
  }
});

module.exports = router;