import multer from "multer";
import path from "path";
import { randomUUID } from "crypto";
import "dotenv/config";

const uploadDir = process.env.UPLOAD_DIR || "./uploads";
const maxFileSize = parseInt(process.env.MAX_FILE_SIZE || "5242880", 10); // 5MB

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${randomUUID()}${ext}`);
    },
});

const fileFilter = (
    _req: Express.Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback
) => {
    const allowed = ["image/jpeg", "image/png"];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG and PNG files are allowed"));
    }
};

export const uploadProof = multer({
    storage,
    fileFilter,
    limits: { fileSize: maxFileSize },
});
