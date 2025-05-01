import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadImage = async (req, res) => {
  try {
    console.log('Starting upload process...');
    console.log('Uploaded file details:', {
      filename: req.file?.filename,
      mimetype: req.file?.mimetype,
      size: req.file?.size,
      path: req.file?.path
    });

    if (!req.file) {
      console.error('No file uploaded');
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Get the absolute path of the uploaded file
    const filePath = path.resolve(req.file.path);
    console.log('Absolute file path:', filePath);

    try {
      console.log('Initiating Cloudinary upload...');
      console.log('Cloudinary config:', {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY ? 'present' : 'missing',
        api_secret: process.env.CLOUDINARY_API_SECRET ? 'present' : 'missing'
      });

      // upload to cloudinary
      const result = await cloudinary.uploader.upload(filePath);
      console.log("Cloudinary Upload Result:", {
        public_id: result.public_id,
        secure_url: result.secure_url,
        format: result.format,
        width: result.width,
        height: result.height
      });

      // remove the temporary file
      fs.unlink(filePath, (err) => {
        if (err) console.error('Failed to delete local file:', err);
        else console.log('Successfully deleted local file');
      });

      // return the secure url
      console.log('Sending successful response with URL:', result.secure_url);
      res.json({ 
        secure_url: result.secure_url 
      });
    } catch (cloudinaryError) {
      console.error('Cloudinary upload error:', cloudinaryError);
      res.status(500).json({ 
        message: "Error uploading to Cloudinary",
        error: cloudinaryError.message 
      });
    }
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      message: "Error processing upload",
      error: error.message 
    });
  }
};

export { uploadImage }; 