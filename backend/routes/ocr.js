const express = require('express');
const multer = require('multer');
const path = require('path');
const Tesseract = require('tesseract.js');
const sharp = require('sharp');
const moment = require('moment');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// OCR endpoint to extract expiry date from product image
router.post('/extract-expiry', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No image provided' });
    }

    const imagePath = req.file.path;
    
    // Preprocess image for better OCR
    const processedImage = await sharp(imagePath)
      .greyscale()
      .normalize()
      .sharpen()
      .toBuffer();

    // Run OCR
    const { data: { text } } = await Tesseract.recognize(processedImage, 'eng', {
      logger: m => console.log(m) // Optional: log progress
    });

    // Extract date from OCR text
    const expiryDate = extractDate(text);
    
    if (!expiryDate) {
      return res.json({ 
        success: false, 
        error: 'Could not detect expiry date. Please ensure the date is clearly visible.',
        ocrText: text 
      });
    }

    // Calculate days until expiry
    const daysUntilExpiry = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    
    let status = 'safe';
    if (daysUntilExpiry < 0) status = 'expired';
    else if (daysUntilExpiry <= 3) status = 'critical';
    else if (daysUntilExpiry <= 7) status = 'near_expiry';

    res.json({
      success: true,
      data: {
        expiryDate: expiryDate,
        daysUntilExpiry: daysUntilExpiry,
        status: status,
        ocrText: text,
        recommendation: getRecommendation(daysUntilExpiry)
      }
    });

  } catch (error) {
    console.error('OCR Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Helper function to extract date from text
function extractDate(text) {
  // Common date patterns
  const datePatterns = [
    // DD/MM/YYYY or DD-MM-YYYY
    /(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/g,
    // DD MMM YYYY
    /(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{2,4})/gi,
    // YYYY-MM-DD
    /(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/g,
    // DD.MM.YYYY
    /(\d{1,2})\.(\d{1,2})\.(\d{2,4})/g
  ];

  let bestDate = null;
  let minDaysFromNow = Infinity;

  for (const pattern of datePatterns) {
    const matches = [...text.matchAll(pattern)];
    for (const match of matches) {
      try {
        let date;
        if (pattern.source.includes('MMM')) {
          // Handle month names
          const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                            'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
          const day = parseInt(match[1]);
          const month = monthNames.indexOf(match[2].toLowerCase());
          const year = parseInt(match[3].length === 2 ? '20' + match[3] : match[3]);
          date = new Date(year, month, day);
        } else {
          // Handle numeric dates
          const parts = match.slice(1, 4).map(p => parseInt(p));
          if (parts[2] < 100) parts[2] += 2000; // Convert 2-digit year
          
          // Try different interpretations
          const interpretations = [
            new Date(parts[2], parts[1] - 1, parts[0]), // DD/MM/YYYY
            new Date(parts[0], parts[1] - 1, parts[2]), // YYYY/MM/DD
            new Date(parts[2], parts[0] - 1, parts[1]) // MM/DD/YYYY
          ];
          
          // Find the date closest to future (likely expiry date)
          date = interpretations.find(d => d > new Date()) || interpretations[0];
        }

        if (date && !isNaN(date.getTime())) {
          const daysFromNow = (date - new Date()) / (1000 * 60 * 60 * 24);
          // Prefer dates in the future (expiry dates)
          if (daysFromNow >= -30 && daysFromNow < minDaysFromNow) {
            minDaysFromNow = daysFromNow;
            bestDate = date.toISOString().split('T')[0];
          }
        }
      } catch (e) {
        continue;
      }
    }
  }

  return bestDate;
}

function getRecommendation(daysUntilExpiry) {
  if (daysUntilExpiry < 0) {
    return 'Product has expired. Write off immediately.';
  } else if (daysUntilExpiry <= 1) {
    return 'CRITICAL: Expires today! Run 30% discount immediately.';
  } else if (daysUntilExpiry <= 3) {
    return 'URGENT: Expires in ' + daysUntilExpiry + ' days. Run 20% discount from 4-6 PM today.';
  } else if (daysUntilExpiry <= 7) {
    return 'Near expiry: ' + daysUntilExpiry + ' days left. Consider 15% discount.';
  } else {
    return 'Safe: ' + daysUntilExpiry + ' days until expiry.';
  }
}

module.exports = router;


