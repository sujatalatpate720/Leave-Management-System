const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

// Store uploaded files in the uploads folder.

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${uniqueName}${extension}`);
    }
});

// Allow only PDF, JPG, JPEG and PNG.
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png"];
  const allowedMimeTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png"
  ];

  const extension = path.extname(file.originalname).toLowerCase();

  if (
    allowedExtensions.includes(extension) &&
    allowedMimeTypes.includes(file.mimetype)
  ) {
    return cb(null, true);
  }

  cb(new Error("Only PDF, JPG, JPEG and PNG files are allowed."));
};

// Maximum file size: 5 MB.
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

const uploadSingle = (req, res, next) => {
  upload.single("supportingDocument")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          message: "File size must not exceed 5 MB."
        });
      }

      return res.status(400).json({
        message: err.message
      });
    }

    if (err) {
      return res.status(400).json({
        message: err.message
      });
    }

    next();
  });
};

module.exports = uploadSingle;