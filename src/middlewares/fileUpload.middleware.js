import multer from "multer";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

// Absolute path to project-root uploads folder
const UPLOAD_DIR = join(process.cwd(), "uploads");
mkdirSync(UPLOAD_DIR, { recursive: true });

// mime types
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR);
  },
  filename: function (req, file, cb) {
    const safeName = file.originalname
      .replace(/[^a-zA-Z0-9._-]/g, "_") // replace invalid characters/whitespace with underscores
      .replace(/\.\./g, ""); // replace double dots with nothing to prevent path traversal attacks

    cb(null, `${Date.now()}-${safeName}`);
  },
});

// create file filter
const fileFilter = (req, file, cb) => {
  // checks if the file type is allowed
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    // allow the file
    cb(null, true);
  } else {
    // reject the file with an error message
    cb(new Error(`File type ${file.mimetype} is not allowed.`), false);
  }
};

// export middleware
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
});

export default upload;
