const multer = require("multer");
const fs = require("fs");
const path = require("path");
const Helper = require("../helper/Helper");

// Sanitize filenames
const sanitizeFileName = (filename) => {
  return filename.replace(/[^a-zA-Z0-9.]/g, "_");
};

// Main function: pass a config of { fieldName: folderPath }
const createMultiFieldUploader = (fieldToFolderMap) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const folderRelativePath = fieldToFolderMap[file.fieldname];
      if (!folderRelativePath) {
        return cb(new Error("Invalid upload field name"), null);
      }

      const fullFolderPath = path.join(__dirname, "../../", folderRelativePath);

      // Create folder if doesn't exist
      if (!fs.existsSync(fullFolderPath)) {
        fs.mkdirSync(fullFolderPath, { recursive: true });
      }

      cb(null, fullFolderPath);
    },
    filename: (req, file, cb) => {
      const filename =
        Helper.generateRandomString(5) +
        "-" +
        sanitizeFileName(file.originalname);
      cb(null, filename);
    },
  });

  const allowedMimeTypes = [
    "image/png",
    "image/jpg",
    "image/jpeg",
    "image/webp",
    "application/pdf",
  ];

  const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Unsupported file type"), false);
    }
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  });
};

module.exports = createMultiFieldUploader;
