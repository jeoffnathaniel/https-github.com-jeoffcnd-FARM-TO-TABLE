import express from 'express';
import multer from 'multer';
import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';
import { uploadImage } from '../controllers/uploadController.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

// ensure uploads directory exists with absolute path
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

console.log('Uploads directory:', uploadsDir);

// configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        console.log('Saving file to:', uploadsDir);
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        // create a unique filename
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const filename = uniqueSuffix + path.extname(file.originalname);
        console.log('Generated filename:', filename);
        cb(null, filename);
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Accept images only
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    }
});

// Protected routes (authentication required)
// router.use(authMiddleware);
// router.use(adminMiddleware);

// route to upload image
router.post("/", upload.single('image'), async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        
        next();
    } catch (error) {
        console.error('Error in upload middleware:', error);
        res.status(500).json({ message: error.message });
    }
}, uploadImage);

router.post("/upload", (req, res, next) => {
    next();
}, upload.single('image'), (req, res, next) => {
    console.log('Upload middleware completed');
    next();
}, uploadImage);

export default router;